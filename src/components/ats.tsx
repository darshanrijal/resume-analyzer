import { cn } from "~/lib/utils";

interface ATSProps {
	score: Feedback["ATS"]["score"];
	suggestions: Feedback["ATS"]["tips"];
}
export const ATS = ({ score, suggestions }: ATSProps) => {
	return (
		<div
			className={cn(
				"flex w-full flex-col gap-4 rounded-2xl bg-gradient-to-b to-light-white p-8 shadow-md",
				score > 69
					? "from-green-100"
					: score > 49
						? "from-yellow-100"
						: "from-red-100",
			)}
		>
			<div className="flex flex-row items-center gap-4">
				<img
					src={
						score > 69
							? "/icons/ats-good.svg"
							: score > 49
								? "/icons/ats-warning.svg"
								: "/icons/ats-bad.svg"
					}
					alt="ATS"
					className="h-10 w-10"
				/>
				<p className="font-semibold text-2xl">ATS Score - {score}/100</p>
			</div>
			<div className="flex flex-col gap-2">
				<p className="font-medium text-xl">
					How well does your resume pass through Applicant Tracking Systems?
				</p>
				<p className="text-gray-500 text-lg">
					Your resume was scanned like an employer would. Here's how it
					performed:
				</p>
				{suggestions.map((suggestion) => (
					<div
						className="flex flex-row items-center gap-2"
						key={suggestion.tip}
					>
						<img
							src={
								suggestion.type === "good"
									? "/icons/check.svg"
									: "/icons/warning.svg"
							}
							alt="ATS"
							className="h-4 w-4"
						/>
						<p className="text-gray-500 text-lg">{suggestion.tip}</p>
					</div>
				))}
				<p className="text-gray-500 text-lg">
					Want a better score? Improve your resume by applying the suggestions
					listed below.
				</p>
			</div>
		</div>
	);
};
