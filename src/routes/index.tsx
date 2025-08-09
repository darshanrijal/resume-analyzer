import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "~/components/navbar";
import { ResumeCard } from "~/components/resume-card";
import { resumes } from "~/constants";

export const Route = createFileRoute("/")({
	component: Index,
});

function Index() {
	// TODO: Add  className="bg-[url('/images/bg-main.svg')] bg-cover" later
	return (
		<main className="bg-gray-100">
			<Navbar />
			<section className="main-section py-16">
				<div className="page-heading">
					<h1>Track your Applications & Reusme Ratings</h1>
					<h2>Review your submissions and check AI Powered feeback</h2>
				</div>

				{resumes.length > 0 && (
					<div className="resumes-section">
						{resumes.map((resume) => (
							<ResumeCard key={resume.id} resume={resume} />
						))}
					</div>
				)}
			</section>
		</main>
	);
}
