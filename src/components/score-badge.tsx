import type React from "react";

interface ScoreBadgeProps {
	score: number;
}

export const ScoreBadge: React.FC<ScoreBadgeProps> = ({ score }) => {
	const getColorClasses = (value: number) => {
		if (value >= 90) return "bg-green-100 text-green-800";
		if (value >= 75) return "bg-lime-100 text-lime-800";
		if (value >= 60) return "bg-yellow-100 text-yellow-800";
		if (value >= 40) return "bg-orange-100 text-orange-800";
		return "bg-red-100 text-red-800";
	};

	const getLabel = (value: number) => {
		if (value >= 90) return "Outstanding";
		if (value >= 75) return "Excellent";
		if (value >= 60) return "Good Work";
		if (value >= 40) return "Needs Improvement";
		return "Poor";
	};

	return (
		<div
			className={`inline-block rounded-full px-3 py-1 ${getColorClasses(score)}`}
		>
			<p className="font-medium text-sm">{getLabel(score)}</p>
		</div>
	);
};
