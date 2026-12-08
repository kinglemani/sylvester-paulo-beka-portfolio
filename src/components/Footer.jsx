const footerLinks = [
	{ label: "Home", href: "#home" },
	{ label: "About", href: "#about" },
	{ label: "Ventures", href: "#ventures" },
	{ label: "Leadership", href: "#leadership" },
	{ label: "Initiatives", href: "#initiatives" },
	{ label: "Experience", href: "#experience" },
	{ label: "Contact", href: "#contact" },
];

function Footer() {
	return (
		<footer className="border-t border-border bg-page px-6 py-10 sm:px-10 lg:px-16">
			<div className="mx-auto max-w-7xl">
				<div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
					<a href="#home" className="group w-fit">
						<span className="text-xl font-extrabold tracking-tight text-heading">
							SPB<span className="text-accent">.</span>
						</span>
						<p className="mt-1 text-xs tracking-wide text-body">
							The Patriotic Citizen
						</p>
					</a>

					<nav aria-label="Footer navigation">
						<ul className="flex flex-wrap gap-x-6 gap-y-3">
							{footerLinks.map((link) => (
								<li key={link.href}>
									<a
										href={link.href}
										className="text-sm text-body transition-colors duration-300 hover:text-accent"
									>
										{link.label}
									</a>
								</li>
							))}
						</ul>
					</nav>
				</div>

				<div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-xs text-body sm:flex-row sm:items-center sm:justify-between">
					<p>
						© 2026
						{new Date().getFullYear() > 2026 &&
							` - ${new Date().getFullYear()}`}{" "}
						Sir Sylvester Paulo Beka. All rights reserved.
					</p>

					<a
						href="#home"
						className="w-fit transition-colors duration-300 hover:text-accent"
					>
						Back to top ↑
					</a>
				</div>
			</div>
		</footer>
	);
}

export default Footer;
