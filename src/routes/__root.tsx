// src/routes/__root.tsx
/// <reference types="vite/client" />

import {
	createRootRoute,
	HeadContent,
	Outlet,
	Scripts,
} from "@tanstack/react-router";
import { type ReactNode, useEffect } from "react";
import { usePuterStore } from "~/lib/puter";
import tw from "~/styles/globals.css?url";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1",
			},
			{
				title: "Resumind | AI Resume Analayzer",
			},
			{
				name: "description",
				content: "Smart feedback for your dream job",
			},
		],
		links: [
			{
				rel: "stylesheet",
				href: tw,
			},
			{
				rel: "shortcut icon",
				type: "image/x-icon",
				href: "/favicon.ico",
			},
		],
	}),
	component: RootComponent,
	// TODO: Create a not found global component
	notFoundComponent: () => <div>Not found</div>,
});

function RootComponent() {
	return (
		<RootDocument>
			<Outlet />
		</RootDocument>
	);
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
	const { init } = usePuterStore();

	useEffect(() => {
		init();
	}, [init]);
	return (
		<html lang="en">
			<head>
				<HeadContent />
			</head>
			<body>
				{children}
				<script src="https://js.puter.com/v2/"></script>
				<Scripts />
			</body>
		</html>
	);
}
