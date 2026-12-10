import { useEffect, useState } from "react";
import Button from "./Button";

const navLinks = [
	{ label: "Home", href: "#home" },
	{ label: "About", href: "#about" },
	{ label: "Ventures", href: "#ventures" },
	{ label: "Leadership", href: "#leadership" },
	{ label: "Initiatives", href: "#initiatives" },
	{ label: "Experience", href: "#experience" },
	{ label: "Contact", href: "#contact" },
];

function MenuIcon({ open }) {
	return open ? (
		<svg
			aria-hidden="true"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			className="h-6 w-6"
		>
			<path d="M18 6 6 18M6 6l12 12" />
		</svg>
	) : (
		<svg
			aria-hidden="true"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			className="h-6 w-6"
		>
			<path d="M4 7h16M4 12h16M4 17h16" />
		</svg>
	);
}

function Navbar() {
	const [scrolled, setScrolled] = useState(false);
	const [menuOpen, setMenuOpen] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > 40);
		};

		handleScroll();

		window.addEventListener("scroll", handleScroll, {
			passive: true,
		});

		return () => {
			window.removeEventListener("scroll", handleScroll);
		};
	}, []);

	const closeMenu = () => setMenuOpen(false);

	return (
		<header
			className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
				scrolled || menuOpen
					? "border-white/10 bg-page/95 shadow-lg shadow-black/10 backdrop-blur-md"
					: "border-transparent bg-transparent"
			}`}
		>
			<nav
				className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-6 sm:py-4 lg:px-10 lg:py-5"
				aria-label="Main navigation"
			>
				<a
					href="#home"
					className="font-display text-xl font-extrabold tracking-tight text-heading sm:text-2xl"
					onClick={closeMenu}
				>
					SPB<span className="text-accent">.</span>
				</a>

				<div className="hidden items-center gap-8 lg:flex">
					{navLinks.map((link) => (
						<a
							key={link.href}
							href={link.href}
							className="text-sm font-medium text-body transition-colors duration-200 hover:text-accent"
						>
							{link.label}
						</a>
					))}

					<Button href="#contact">Let's Talk</Button>
				</div>

				<button
					type="button"
					className="flex h-10 w-10 items-center justify-center rounded-lg text-heading transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:hidden"
					aria-label={menuOpen ? "Close menu" : "Open menu"}
					aria-expanded={menuOpen}
					aria-controls="mobile-navigation"
					onClick={() => setMenuOpen(!menuOpen)}
				>
					<MenuIcon open={menuOpen} />
				</button>
			</nav>

			{menuOpen && (
				<div
					id="mobile-navigation"
					className="border-t border-white/10 bg-page px-5 py-5 sm:px-6 sm:py-6 lg:hidden"
				>
					<div className="flex flex-col gap-4">
						{navLinks.map((link) => (
							<a
								key={link.href}
								href={link.href}
								onClick={closeMenu}
								className="text-sm font-medium text-body transition-colors hover:text-accent"
							>
								{link.label}
							</a>
						))}

						<Button href="#contact" onClick={closeMenu}>
							Let's Talk
						</Button>
					</div>
				</div>
			)}
		</header>
	);
}

export default Navbar;
