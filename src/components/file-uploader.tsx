import { useCallback, useRef, useState } from "react";
import { useDropzone } from "react-dropzone";
import { formatSize } from "~/lib/utils";

type Props = {
	onFileSelect: (selectedFile: File | undefined) => void;
};

export const FileUploader = ({ onFileSelect }: Props) => {
	const [selectedFile, setSelectedFile] = useState<File | undefined>(undefined);
	const inputRef = useRef<HTMLInputElement | null>(null);

	const onDrop = useCallback(
		(acceptedFiles: File[]) => {
			const f = acceptedFiles?.[0];
			setSelectedFile(f);
			onFileSelect(f);
		},
		[onFileSelect],
	);

	const { getRootProps, getInputProps } = useDropzone({
		onDrop,
		multiple: false,
		accept: {
			"application/pdf": [".pdf"],
		},
		maxSize: 20 * 1024 * 1024,
	});

	const handleRemove = (e: React.MouseEvent<HTMLButtonElement>) => {
		// IMPORTANT: preventDefault is necessary to stop the label's default activation.
		e.preventDefault();
		e.stopPropagation();

		setSelectedFile(undefined);
		onFileSelect(undefined);

		// Clear native input so react-dropzone stops remembering the file
		if (inputRef.current) {
			inputRef.current.value = "";
		}
	};

	// Do NOT pass `ref` into getInputProps(); instead spread and attach ref separately.
	const inputProps = getInputProps();

	return (
		<div className="gradient-border w-full">
			{/* label is interactive — OK to be clickable */}
			<label
				{...getRootProps()}
				className="cursor-pointer block p-4"
				aria-label="Upload PDF"
			>
				{/* attach ref after spreading input props to avoid the TS error */}
				<input {...inputProps} ref={inputRef} />

				<div className="space-y-4">
					{selectedFile ? (
						<div className="uploader-selected-file flex items-center justify-between">
							<div className="flex items-center space-x-3">
								<img src="/images/pdf.png" alt="pdf" className="h-10 w-10" />
								<div>
									<p
										className="text-sm font-medium text-gray-700 truncate max-w-xs"
										title={selectedFile.name}
									>
										{selectedFile.name}
									</p>
									<p className="text-sm text-gray-500">
										{formatSize(selectedFile.size)}
									</p>
								</div>
							</div>

							<button
								type="button"
								className="p-2"
								onClick={handleRemove}
								aria-label="Remove file"
							>
								<img src="/icons/cross.svg" alt="remove" className="h-4 w-4" />
							</button>
						</div>
					) : (
						<div className="text-center">
							<div className="justify-center mx-auto flex h-16 w-16 items-center mb-2">
								<img src="/icons/info.svg" alt="upload" className="h-20 w-20" />
							</div>
							<p className="text-lg text-gray-500">
								<span className="font-semibold">Click to upload</span> or drag
								and drop
							</p>
							<p className="text-lg text-gray-500">PDF (MAX 20MB)</p>
						</div>
					)}
				</div>
			</label>
		</div>
	);
};
