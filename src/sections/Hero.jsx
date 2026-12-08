import Button from "../components/Button";
import heroPortrait from "../assets/images/hero-portrait.webp";

function Hero() {
	return (
		<section
			id="home"
			className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-32 lg:px-10"
		>
			{/* Background decoration */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-accent/10 blur-[120px]"
			/>

			<div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">
				{/* Hero content */}
				<div className="flex flex-col items-start">
					<span className="hero-enter inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-accent">
						<span className="h-px w-8 bg-accent" />
						The Patriotic Citizen
					</span>

					<h1 className="hero-enter hero-delay-1 mt-7 max-w-3xl font-display text-5xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-6xl lg:text-7xl xl:text-8xl">
						Building
						<span className="block text-accent">
							opportunities.
						</span>
						Creating change.
					</h1>

					<p className="hero-enter hero-delay-2 mt-7 max-w-xl text-base leading-8 text-body sm:text-lg">
						I'm Sylvester Paulo Beka — an entrepreneur, investor and
						community advocate passionate about creating
						opportunities and contributing to meaningful
						development.
					</p>

					<div className="hero-enter hero-delay-3 mt-9 flex flex-wrap gap-4">
						<Button href="#about">
							Explore My Journey
							<span aria-hidden="true">↗</span>
						</Button>

						<Button variant="secondary" href="#contact">
							Get In Touch
						</Button>
					</div>

					<div className="hero-enter hero-delay-4 mt-14 flex items-center gap-4 border-t border-white/10 pt-6">
						<span className="text-sm font-semibold text-heading">
							Entrepreneur
						</span>

						<span className="h-1 w-1 rounded-full bg-growth" />

						<span className="text-sm font-semibold text-heading">
							Investor
						</span>

						<span className="h-1 w-1 rounded-full bg-growth" />

						<span className="text-sm font-semibold text-heading">
							Advocate
						</span>
					</div>
				</div>

				{/* Portrait area */}
				<div className="hero-enter hero-delay-2 relative mx-auto w-full max-w-md lg:max-w-none">
					{/* Decorative background glow */}
					<div
						aria-hidden="true"
						className="absolute inset-4 rounded-full bg-accent/10 blur-3xl"
					/>

					{/* Portrait container */}
					<div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-2xl shadow-black/30">
						<img
							src={heroPortrait}
							alt="Professional portrait placeholder"
							className="h-full w-full object-cover object-center"
							loading="eager"
							fetchPriority="high"
							decoding="async"
						/>

						{/* Image overlay */}
						<div className="absolute inset-0 bg-gradient-to-t from-page/90 via-transparent to-transparent" />

						{/* Identity label */}
						<div className="absolute inset-x-0 bottom-0 p-6">
							<p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
								The Patriotic Citizen
							</p>

							<p className="mt-2 font-display text-xl font-bold text-heading">
								Sylvester Paulo Beka
							</p>
						</div>
					</div>

					{/* Decorative accent */}
					<div
						aria-hidden="true"
						className="absolute -bottom-5 -right-5 -z-10 h-32 w-32 rounded-2xl border border-accent/30"
					/>
				</div>
			</div>

			{/* Scroll indicator */}
			<a
				href="#about"
				aria-label="Scroll to the About section"
				className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-body transition-colors hover:text-accent md:flex"
			>
				<span className="text-[10px] font-semibold uppercase tracking-[0.25em]">
					Scroll to explore
				</span>

				<span aria-hidden="true" className="animate-bounce text-lg">
					↓
				</span>
			</a>
		</section>
	);
}

export default Hero;
