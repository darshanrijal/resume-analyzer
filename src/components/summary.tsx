import clsx from "clsx";
import { cn } from "~/lib/utils";
import { ScoreBadge } from "./score-badge";
import { ScoreGaze } from "./score-gaze";

type Props = {
	feedback: Feedback;
};

const Category = ({ score, title }: { title: string; score: number }) => {
	const textColor = (() => {
		if (score > 70) {
			return clsx("text-green-600");
		} else if (score > 49) {
			return clsx("text-yellow-400");
		} else {
			return clsx("text-red-600");
		}
	})();
	return (
		<div className="resume-summary">
			<div className="category">
				<div className="flex flex-row items-center justify-start gap-2">
					<p className="text-2xl">{title}</p>
					<ScoreBadge score={score} />
					<p className="text-2xl">
						<span className={cn(textColor)}>{score}</span>/100
					</p>
				</div>
			</div>
		</div>
	);
};
export const Summary = ({ feedback }: Props) => {
	return (
		<div className="w-full rounded-2xl bg-white shadow-md">
			<div className="flex items-center gap-8 p-4">
				<ScoreGaze score={feedback.overallScore} />
				<div className="flex flex-col gap-2">
					<h2 className="font-bold text-2xl">Your Resume Score</h2>
					<p className="text-gray-500 text-sm">
						The score is calculated based on variables listed below
					</p>
				</div>
			</div>

			<Category title="Tone & Style" score={feedback.toneAndStyle.score} />
			<Category title="Content" score={feedback.content.score} />
			<Category title="Structure" score={feedback.structure.score} />
			<Category title="Skills" score={feedback.skills.score} />
		</div>
	);
};
