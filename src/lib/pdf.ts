export interface PdfConversionResult {
	imageUrl: string;
	file: File | null;
	error?: string;
}

import type * as pdfjsLibType from "pdfjs-dist";

let pdfjsLib: typeof pdfjsLibType | null = null;
let loadPromise: Promise<typeof pdfjsLibType> | null = null;

async function loadPdfJs(): Promise<typeof pdfjsLibType> {
	if (pdfjsLib) return pdfjsLib;
	if (loadPromise) return loadPromise;

	loadPromise = (async () => {
		try {
			// Use the standard pdfjs-dist import which has proper TypeScript declarations
			const lib = await import("pdfjs-dist");

			// Set worker source to a compatible version
			lib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

			console.log("PDF.js library loaded successfully");
			pdfjsLib = lib;
			return lib;
		} catch (error) {
			console.error("Failed to load PDF.js:", error);
			throw error;
		}
	})();

	return loadPromise;
}

export async function convertPdfToImage(
	file: File,
): Promise<PdfConversionResult> {
	try {
		console.log("Starting PDF conversion for:", file.name);

		const lib = await loadPdfJs();
		console.log("PDF.js library loaded");

		const arrayBuffer = await file.arrayBuffer();
		console.log("File read as array buffer, size:", arrayBuffer.byteLength);

		const pdf = await lib.getDocument({
			data: arrayBuffer,
			// Add these options for better compatibility
			verbosity: 0, // Reduce console noise
			isEvalSupported: false, // Disable eval for security
		}).promise;

		console.log("PDF document loaded, pages:", pdf.numPages);

		const page = await pdf.getPage(1);
		console.log("First page loaded");

		// Use a reasonable scale - too high can cause memory issues
		const viewport = page.getViewport({ scale: 2.0 });
		const canvas = document.createElement("canvas");
		const context = canvas.getContext("2d");

		canvas.width = viewport.width;
		canvas.height = viewport.height;

		console.log("Canvas created:", {
			width: canvas.width,
			height: canvas.height,
		});

		if (!context) {
			return {
				imageUrl: "",
				file: null,
				error: "Failed to get canvas 2D context",
			};
		}

		context.imageSmoothingEnabled = true;
		context.imageSmoothingQuality = "high";

		console.log("Starting page render...");
		await page.render({
			canvas,
			canvasContext: context,
			viewport,
		}).promise;

		console.log("Page rendered successfully");

		return new Promise<PdfConversionResult>((resolve) => {
			canvas.toBlob(
				(blob) => {
					if (blob) {
						console.log("Blob created, size:", blob.size);
						const originalName = file.name.replace(/\.pdf$/i, "");
						const imageFile = new File([blob], `${originalName}.png`, {
							type: "image/png",
						});

						const imageUrl = URL.createObjectURL(blob);
						console.log("Image conversion completed successfully");

						resolve({
							imageUrl,
							file: imageFile,
						});
					} else {
						console.error("Failed to create blob from canvas");
						resolve({
							imageUrl: "",
							file: null,
							error: "Failed to create image blob",
						});
					}
				},
				"image/png",
				0.95, // Slightly compress to reduce file size
			);
		});
	} catch (err) {
		console.error("PDF conversion error:", err);
		return {
			imageUrl: "",
			file: null,
			error: `Failed to convert PDF: ${err instanceof Error ? err.message : err}`,
		};
	}
}
