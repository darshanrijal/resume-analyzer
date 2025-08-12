import { cn } from "~/lib/utils";
import {
	Accordion,
	AccordionContent,
	AccordionHeader,
	AccordionItem,
} from "./accordion";

const ScoreBadge = ({ score }: { score: number }) => {
	return (
		<div
			className={cn(
				"flex flex-row items-center gap-1 rounded-[96px] px-2 py-0.5",
				score > 69
					? "bg-badge-green"
					: score > 39
						? "bg-badge-yellow"
						: "bg-badge-red",
			)}
		>
			<img
				src={score > 69 ? "/icons/check.svg" : "/icons/warning.svg"}
				alt="score"
				className="size-4"
			/>
			<p
				className={cn(
					"font-medium text-sm",
					score > 69
						? "text-badge-green-text"
						: score > 39
							? "text-badge-yellow-text"
							: "text-badge-red-text",
				)}
			>
				{score}/100
			</p>
		</div>
	);
};

const CategoryHeader = ({
	title,
	categoryScore,
}: {
	title: string;
	categoryScore: number;
}) => {
	return (
		<div className="flex flex-row items-center gap-4 py-2">
			<p className="font-semibold text-2xl">{title}</p>
			<ScoreBadge score={categoryScore} />
		</div>
	);
};

const CategoryContent = ({
	tips,
}: {
	tips: { type: "good" | "improve"; tip: string; explanation: string }[];
}) => {
	return (
		<div className="flex w-full flex-col items-center gap-4">
			<div className="sr-only">
				{tips.map((tip) => (
					<div className="flex flex-row items-center gap-2" key={tip.tip}>
						<img
							src={
								tip.type === "good" ? "/icons/check.svg" : "/icons/warning.svg"
							}
							alt="score"
							className="size-5"
						/>
						<p className="text-gray-500 text-xl">{tip.tip}</p>
					</div>
				))}
			</div>
			<div className="flex w-full flex-col gap-4">
				{tips.map((tip) => (
					<div
						key={tip.tip}
						className={cn(
							"flex flex-col gap-2 rounded-2xl p-4",
							tip.type === "good"
								? "border border-green-200 bg-green-50 text-green-700"
								: "border border-yellow-200 bg-yellow-50 text-yellow-700",
						)}
					>
						<div className="flex flex-row items-center gap-2">
							<img
								src={
									tip.type === "good"
										? "/icons/check.svg"
										: "/icons/warning.svg"
								}
								alt="score"
								className="size-5"
							/>
							<p className="font-semibold text-xl">{tip.tip}</p>
						</div>
						<p>{tip.explanation}</p>
					</div>
				))}
			</div>
		</div>
	);
};

export const Details = ({ feedback }: { feedback: Feedback }) => {
	return (
		<div className="flex w-full flex-col gap-4">
			<Accordion>
				<AccordionItem>
					<AccordionHeader itemId="tone-style">
						<CategoryHeader
							title="Tone & Style"
							categoryScore={feedback.toneAndStyle.score}
						/>
					</AccordionHeader>
					<AccordionContent itemId="tone-style">
						<CategoryContent tips={feedback.toneAndStyle.tips} />
					</AccordionContent>
				</AccordionItem>
				<AccordionItem>
					<AccordionHeader itemId="content">
						<CategoryHeader
							title="Content"
							categoryScore={feedback.content.score}
						/>
					</AccordionHeader>
					<AccordionContent itemId="content">
						<CategoryContent tips={feedback.content.tips} />
					</AccordionContent>
				</AccordionItem>
				<AccordionItem>
					<AccordionHeader itemId="structure">
						<CategoryHeader
							title="Structure"
							categoryScore={feedback.structure.score}
						/>
					</AccordionHeader>
					<AccordionContent itemId="structure">
						<CategoryContent tips={feedback.structure.tips} />
					</AccordionContent>
				</AccordionItem>
				<AccordionItem>
					<AccordionHeader itemId="skills">
						<CategoryHeader
							title="Skills"
							categoryScore={feedback.skills.score}
						/>
					</AccordionHeader>
					<AccordionContent itemId="skills">
						<CategoryContent tips={feedback.skills.tips} />
					</AccordionContent>
				</AccordionItem>
			</Accordion>
		</div>
	);
};
