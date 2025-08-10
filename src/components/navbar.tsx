import { Link } from "@tanstack/react-router";

export const Navbar = () => {
	return (
		<nav className="navbar">
			<Link to="/">
				<p className="font-bold text-2xl text-gradient">Resumind</p>
			</Link>

			<Link to="/upload" className="primary-button w-fit">
				Upload Resume
			</Link>
		</nav>
	);
};
