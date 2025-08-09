import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { z } from "zod";
import { usePuterStore } from "~/lib/puter";

const validateSearch = z.object({
	next: z.string().transform((v) => (v.startsWith("/") ? v : `/${v}`)),
});

export const Route = createFileRoute("/auth")({
	component: AuthPage,
	head: () => ({
		meta: [
			{
				title: "Resumind | Auth",
			},
			{
				name: "description",
				content: "Log into your account",
			},
		],
	}),
	validateSearch,
});

function AuthPage() {
	const { isLoading, auth } = usePuterStore();
	const { next } = Route.useSearch();
	const navigate = useNavigate();
	useEffect(() => {
		if (auth.isAuthenticated) {
			navigate({ to: next });
		}
	}, [auth.isAuthenticated, navigate, next]);

	// TODO: Add  className="bg-[url('/images/bg-auth.svg')] bg-cover" later
	return (
		<main className="flex items-center justify-center bg-gray-100">
			<div className="gradeint-border shadow-lg">
				<section className="flex flex-col gap-8 bg-white rounded-2xl p-10">
					<div className="flex flex-col items-center gap-2 text-center">
						<h1>Welcome</h1>
						<h2>Login to continue your job journey</h2>
					</div>
					<div>
						{isLoading ? (
							<button className="auth-button animate-pulse" type="button">
								<p>Signing you in....</p>
							</button>
						) : auth.isAuthenticated ? (
							<button
								onClick={() => auth.signOut()}
								className="auth-button"
								type="button"
							>
								<p>Log out</p>
							</button>
						) : (
							<button
								className="auth-button"
								type="button"
								onClick={() => auth.signIn()}
							>
								<p>Log in</p>
							</button>
						)}
					</div>
				</section>
			</div>
		</main>
	);
}
