import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FileUploader } from "~/components/file-uploader";
import { Navbar } from "~/components/navbar";

export const Route = createFileRoute("/upload")({
	component: Upload,
});

function Upload() {
	const [isProcessing, setIsProcessing] = useState(false);
	const [file, setFile] = useState<File>();
	const [statusText, setStatusText] = useState("");

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		// Grab all form fields
		const formData = new FormData(e.currentTarget);
		const companyName = formData.get("company-name")?.toString() || "";
		const jobTitle = formData.get("job-title")?.toString() || "";
		const jobDescription = formData.get("job-description")?.toString() || "";

		// Validate file presence
		if (!file) {
			setStatusText("⚠ Please upload your resume before submitting.");
			return;
		}
	};

	const handleFileSelect = (file: File | undefined) => {
		setFile(file);
	};
	// TODO: Add  className="bg-[url('/images/bg-main.svg')] bg-cover" later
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
							className="flex flex-col gap-4 mt-8"
						>
							<div className="form-div">
								<label htmlFor="company-name">Company name</label>
								<input
									id="company-name"
									type="text"
									name="company-name"
									placeholder="Company name"
								/>
							</div>
							<div className="form-div">
								<label htmlFor="job-title">Job title</label>
								<input
									id="job-title"
									type="text"
									name="job-title"
									placeholder="Job title"
								/>
							</div>
							<div className="form-div">
								<label htmlFor="job-description">Job description</label>
								<textarea
									id="job-description"
									name="job-description"
									placeholder="Job description"
									rows={5}
								/>
							</div>
							<div className="form-div">
								<label htmlFor="uploader">Upload resume</label>
								<FileUploader onFileSelect={handleFileSelect} />
							</div>

							<button type="submit" className="primary-button">
								Analayze Resume
							</button>
						</form>
					)}
				</div>
			</section>
		</main>
	);
}
