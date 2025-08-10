import { Link } from "@tanstack/react-router";
import { ScoreCircle } from "./score-circle";

export const ResumeCard = ({
	resume: { id, feedback, imagePath, companyName, jobTitle },
}: {
	resume: Resume;
}) => {
	return (
		<Link
			to="/resume/$resumeId"
			params={{ resumeId: id }}
			className="resume-card fade-in animate-in duration-1000"
		>
			<div className="resume-card-header">
				<div className="flex flex-col gap-2">
					<h2 className="!text-black break-words font-bold">{companyName}</h2>
					<h3 className="break-words text-gray-500 text-lg">{jobTitle}</h3>
				</div>
				<div className="shrink-0">
					<ScoreCircle score={feedback.overallScore} />
				</div>
			</div>

			<div className="gradient-border fade-in animate-in duration-1000">
				<div className="size-full">
					<img
						src={imagePath}
						alt="resume"
						className="h-[350px] w-full object-cover object-top max-sm:h-50"
					/>
				</div>
			</div>
		</Link>
	);
};
