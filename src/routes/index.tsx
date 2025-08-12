import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { Navbar } from "~/components/navbar";
import { ResumeCard } from "~/components/resume-card";
import { resumes } from "~/constants";
import { usePuterStore } from "~/lib/puter";

export const Route = createFileRoute("/")({
	component: Index,
});

function Index() {
	const { auth, isLoading, fs } = usePuterStore();
	const navigate = useNavigate();
	useEffect(() => {
		if (!isLoading && !auth.isAuthenticated) {
			navigate({ to: "/auth", search: { next: "/" } });
		}
	}, [auth.isAuthenticated, navigate, isLoading]);

	if (isLoading) {
		return (
			<div className="flex min-h-screen items-center justify-center">
				<div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-blue-500"></div>
			</div>
		);
	}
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
