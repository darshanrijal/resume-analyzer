import {
	createFileRoute,
	Link,
	useLocation,
	useNavigate,
} from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ATS } from "~/components/ats";
import { Details } from "~/components/details";
import { Summary } from "~/components/summary";
import { usePuterStore } from "~/lib/puter";
import { getKey } from "~/lib/utils";

export const Route = createFileRoute("/resume/$resumeId")({
	component: RouteComponent,
	head: () => ({
		meta: [
			{
				title: "Resumind | Preview",
			},
			{
				name: "description",
				content: "Detailed overview of your resume",
			},
		],
	}),
});

function RouteComponent() {
	const { resumeId } = Route.useParams();
	const { kv, auth, fs, isLoading } = usePuterStore();
	const [imageUrl, setImageUrl] = useState("");
	const [resumeUrl, setResumeUrl] = useState("");
	const [feedback, setFeedback] = useState<Feedback>();
	const navigate = useNavigate();
	const location = useLocation();

	useEffect(() => {
		if (!isLoading && !auth.isAuthenticated) {
			navigate({ to: "/auth", search: { next: location.pathname } });
		}
	}, [auth.isAuthenticated, navigate, isLoading, location.pathname]);

	useEffect(() => {
		const loadResume = async () => {
			const resume = await kv.get(getKey(resumeId));

			if (!resume) {
				return navigate({ to: "/" });
			}

			const data: Resume = JSON.parse(resume);

			const resumeBlob = await fs.read(data.resumePath);

			if (!resumeBlob) {
				return navigate({ to: "/" });
			}

			const pdfBlob = new Blob([resumeBlob], { type: "application/pdf" });

			const resumeUrl = URL.createObjectURL(pdfBlob);
			setResumeUrl(resumeUrl);

			const imageBlob = await fs.read(data.imagePath);
			if (!imageBlob) {
				return navigate({ to: "/" });
			}

			const imageUrl = URL.createObjectURL(imageBlob);
			setImageUrl(imageUrl);

			setFeedback(data.feedback);
		};

		loadResume();
	}, [resumeId, fs.read, kv.get, navigate]);

	return (
		<main className="!pt-0">
			<nav className="resume-nav">
				<Link to="/" className="back-button">
					<img src="/icons/back.svg" alt="logo" className="h-2.5 w-2.5" />
					<span className="font-semibold text-gray-800 text-sm">
						Back to Homepage
					</span>
				</Link>
			</nav>

			<div className="flex w-full flex-row max-lg:flex-col-reverse">
				<section className="feedback-section sticky top-0 h-screen items-center justify-center bg-[url('/images/bg-small.svg')] bg-cover">
					{imageUrl && resumeUrl ? (
						<div className="fade-in gradient-border h-[90%] w-fit animate-in duration-1000 max-sm:m-0 max-2xl:h-fit">
							<a href={resumeUrl} target="_blank" rel="noopener noreferrer">
								<img
									src={imageUrl}
									alt="resume"
									className="h-full w-full rounded-2xl object-contain"
								/>
							</a>
						</div>
					) : (
						<p>Loading...</p>
					)}
				</section>
				<div className="feedback-section">
					<h2 className="font-bold text-4xl text-black">Resume Preview</h2>
					{feedback ? (
						<div className="fade-in flex animate-in flex-col gap-8 duration-1000">
							<Summary feedback={feedback} />
							<ATS
								score={feedback.ATS.score ?? 0}
								suggestions={feedback.ATS.tips}
							/>
							<Details feedback={feedback} />
						</div>
					) : (
						<img
							src="/images/resume-scan-2.gif"
							className="w-full"
							alt="scanning resume"
						/>
					)}
				</div>
			</div>
		</main>
	);
}
