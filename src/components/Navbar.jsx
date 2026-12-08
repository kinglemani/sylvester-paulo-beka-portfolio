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
				scrolled
					? "border-white/10 bg-page/95 shadow-lg shadow-black/10 backdrop-blur-md"
					: "border-transparent bg-transparent"
			}`}
		>
			<nav
				className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10"
				aria-label="Main navigation"
			>
				<a
					href="#home"
					className="font-display text-2xl font-extrabold tracking-tight text-heading"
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
					className="flex h-10 w-10 items-center justify-center rounded-lg text-heading hover:bg-white/10 lg:hidden"
					aria-label={menuOpen ? "Close menu" : "Open menu"}
					aria-expanded={menuOpen}
					aria-controls="mobile-navigation"
					onClick={() => setMenuOpen(!menuOpen)}
				>
					<span className="text-2xl" aria-hidden="true">
						{menuOpen ? "×" : "☰"}
					</span>
				</button>
			</nav>

			{menuOpen && (
				<div
					id="mobile-navigation"
					className="border-t border-white/10 bg-page px-6 py-6 lg:hidden"
				>
					<div className="flex flex-col gap-5">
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
