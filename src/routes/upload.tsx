import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { FileUploader } from "~/components/file-uploader";
import { Navbar } from "~/components/navbar";
import { prepareInstructions } from "~/constants";
import { convertPdfToImage, type PdfConversionResult } from "~/lib/pdf";
import { usePuterStore } from "~/lib/puter";
import { getKey } from "~/lib/utils";
import type { AIResponse, FSItem } from "~/types/puter";

export const Route = createFileRoute("/upload")({
	component: Upload,
});

type HandleAnalyzeParams = {
	jobTitle: string;
	jobDescription: string;
	companyName: string;
};

function Upload() {
	const [isProcessing, setIsProcessing] = useState(false);
	const [file, setFile] = useState<File>();
	const [statusText, setStatusText] = useState("");
	const { fs, kv, ai } = usePuterStore();
	const navigate = useNavigate();
	const handleAnalyze = async ({
		companyName,
		jobDescription,
		jobTitle,
	}: HandleAnalyzeParams) => {
		try {
			setIsProcessing(true);
			setStatusText("Uploading your file...");

			if (!file) {
				setStatusText("No file passed!");

				return;
			}

			// Step 1: Upload original file
			let uploadedFile: FSItem | undefined;
			try {
				uploadedFile = await fs.upload([file]);
			} catch (uploadError) {
				console.error("File upload error:", uploadError);
				setStatusText("Failed to upload file - check console for details");

				return;
			}

			if (!uploadedFile) {
				setStatusText("Failed to upload file - no response received");

				return;
			}

			setStatusText("Converting to image...");

			// Step 2: Convert PDF to image
			let imageFile: PdfConversionResult;
			try {
				imageFile = await convertPdfToImage(file);
			} catch (conversionError) {
				console.error("PDF conversion error:", conversionError);
				setStatusText("Failed to convert PDF to image");

				return;
			}

			if (!imageFile?.file) {
				setStatusText(
					`Failed to convert PDF to image: ${imageFile?.error || "Unknown error"}`,
				);

				return;
			}

			setStatusText("Uploading the image...");

			// Step 3: Upload converted image
			let uploadedImage: FSItem | undefined;
			try {
				uploadedImage = await fs.upload([imageFile.file]);
			} catch (imageUploadError) {
				console.error("Image upload error:", imageUploadError);
				setStatusText("Failed to upload converted image");

				return;
			}

			if (!uploadedImage) {
				setStatusText("Failed to upload image - no response received");

				return;
			}

			setStatusText("Preparing data...");

			// Step 4: Generate UUID and prepare data
			const uuid = crypto.randomUUID();

			const data = {
				id: uuid,
				resumePath: uploadedFile.path,
				imagePath: uploadedImage.path,
				companyName,
				jobTitle,
				jobDescription,
				feedback: "",
			};

			// Step 5: Store initial data
			const key = getKey(uuid);
			let setResult: boolean | undefined;
			try {
				setResult = await kv.set(key, JSON.stringify(data));
			} catch (kvError) {
				console.error("KV set error:", kvError);
				setStatusText("Failed to save data");

				return;
			}

			if (setResult === false) {
				setStatusText("Failed to save data to storage");

				return;
			}

			setStatusText("Analyzing...");

			// Step 6: Get AI feedback
			let feedback: AIResponse | undefined;
			try {
				const instructions = prepareInstructions({ jobDescription, jobTitle });

				feedback = await ai.feedback(uploadedFile.path, instructions);
			} catch (aiError) {
				console.error("AI feedback error:", aiError);
				setStatusText("Failed to analyze resume with AI");

				return;
			}

			if (!feedback) {
				setStatusText("Error: Failed to get AI analysis");

				return;
			}

			// Step 7: Process feedback
			const feedbackText =
				(typeof feedback.message.content === "string"
					? feedback.message.content
					: feedback.message.content[0]
				)?.toString() ?? "";

			try {
				data.feedback = JSON.parse(feedbackText);
			} catch (parseError) {
				console.error("Failed to parse feedback JSON:", parseError);
				console.log("Storing feedback as string instead");
				data.feedback = feedbackText;
			}

			// Step 8: Update data with feedback
			try {
				await kv.set(key, JSON.stringify(data));
			} catch (finalSaveError) {
				console.error("Final save error:", finalSaveError);
				// Don't fail here since we have the analysis
			}

			setStatusText("Analysis Complete ✅");
			navigate({ to: "/resume/$resumeId", params: { resumeId: data.id } });
		} catch (err) {
			console.error("Unexpected error in handleAnalyze:", err);
			console.error(
				"Error stack:",
				err instanceof Error ? err.stack : "No stack trace",
			);
			setStatusText(
				`Unexpected error: ${err instanceof Error ? err.message : String(err)}`,
			);
		}
	};

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		const formData = new FormData(e.currentTarget);
		const companyName = formData.get("company-name")?.toString() || "";
		const jobTitle = formData.get("job-title")?.toString() || "";
		const jobDescription = formData.get("job-description")?.toString() || "";

		if (!file) {
			setStatusText("Please select a file first");
			return;
		}

		await handleAnalyze({ companyName, jobDescription, jobTitle });
	};

	const handleFileSelect = (file: File | undefined) => {
		setFile(file);
		if (file) {
			setStatusText("");
		}
	};

	return (
		<main className="bg-gray-100">
			<Navbar />
			<section className="main-section">
				<div className="page-heading py-16">
					<h1>Smart feedback for your dream job</h1>
					{isProcessing ? (
						<>
							<h2>{statusText}</h2>
							<img
								src="/images/resume-scan.gif"
								alt="scanning resume"
								className="w-full"
							/>
						</>
					) : (
						<h2>Drop your resume for ATS score and Improvement Tips</h2>
					)}

					{!isProcessing && (
						<form
							id="upload-form"
							onSubmit={handleSubmit}
							className="mt-8 flex flex-col gap-4"
						>
							<div className="form-div">
								<label htmlFor="company-name">Company name</label>
								<input
									id="company-name"
									type="text"
									name="company-name"
									placeholder="Company name"
									required
								/>
							</div>
							<div className="form-div">
								<label htmlFor="job-title">Job title</label>
								<input
									id="job-title"
									type="text"
									name="job-title"
									placeholder="Job title"
									required
								/>
							</div>
							<div className="form-div">
								<label htmlFor="job-description">Job description</label>
								<textarea
									id="job-description"
									name="job-description"
									placeholder="Job description"
									rows={5}
									required
								/>
							</div>
							<div className="form-div">
								<label htmlFor="uploader">Upload resume</label>
								<FileUploader onFileSelect={handleFileSelect} />
								{file && (
									<p className="text-green-600">File selected: {file.name}</p>
								)}
							</div>

							<button type="submit" className="primary-button" disabled={!file}>
								Analyze Resume
							</button>
						</form>
					)}
				</div>
			</section>
		</main>
	);
}
