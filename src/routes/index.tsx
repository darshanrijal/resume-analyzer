import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
	component: Index,
});

function Index() {
	return (
		<main className="flex min-h-screen justify-center items-center">
			<div className="bg-gray-100 p-8 rounded-xl">
				<p className="font-semibold text-4xl">Hello world</p>
			</div>
		</main>
	);
}
