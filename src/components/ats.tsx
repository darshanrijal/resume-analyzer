interface ATSProps {
	score: Feedback["ATS"]["score"];
	suggestions: Feedback["ATS"]["tips"];
}
export const ATS = ({ score, suggestions }: ATSProps) => {
	return <div>ATS</div>;
};
