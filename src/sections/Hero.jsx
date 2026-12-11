import Button from "../components/Button";
import heroPortrait from "../assets/images/hero-portrait.webp";

function Hero() {
	return (
		<section
			id="home"
			className="relative flex min-h-screen items-center overflow-hidden px-5 pb-12 pt-24 sm:px-6 sm:pb-16 sm:pt-28 lg:px-10 lg:pb-20 lg:pt-32"
		>
			{/* Background decoration */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-accent/10 blur-[120px]"
			/>

			<div className="relative mx-auto grid w-full min-w-0 max-w-7xl items-center gap-12 sm:gap-16 lg:grid-cols-2 lg:gap-16">
				{/* Hero content */}
				<div className="flex min-w-0 flex-col items-start">
					<span className="hero-enter inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-accent sm:text-xs sm:tracking-[0.25em]">
						<span className="h-px w-8 shrink-0 bg-accent" />
						The Patriotic Citizen
					</span>

					<h1 className="hero-enter hero-delay-1 mt-6 w-full min-w-0 font-display text-[clamp(2rem,9vw,3rem)] font-extrabold leading-[1.08] tracking-tight text-heading sm:mt-7 sm:text-6xl lg:text-7xl xl:text-8xl">
						Building
						<span className="block text-accent">
							opportunities.
						</span>
						Creating change.
					</h1>

					<p className="hero-enter hero-delay-2 mt-6 max-w-xl text-[15px] leading-7 text-body sm:mt-7 sm:text-lg sm:leading-8">
						I'm Sylvester Paulo Beka, a young Malawian based in
						Rashidiya, Dubai. I'm an entrepreneur and investor,
						serving as Co-founder and CEO of Billionaire Properties
						Ltd, Co-founder and CEO of Right Choice Furniture, and
						Co-founder and Managing Director of S&P Agro Hub.
					</p>

					<div className="hero-enter hero-delay-3 mt-7 flex flex-wrap gap-3 sm:mt-9 sm:gap-4">
						<Button href="#about">
							Investment & Partnerships
							<span aria-hidden="true">↗</span>
						</Button>

						<Button variant="secondary" href="#contact">
							Get In Touch
						</Button>
					</div>

					<div className="hero-enter hero-delay-4 mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-5 sm:mt-14 sm:gap-4 sm:pt-6">
						<span className="text-sm font-semibold text-heading">
							Entrepreneur
						</span>

						<span className="h-1 w-1 rounded-full bg-growth" />

						<span className="text-sm font-semibold text-heading">
							Investor
						</span>

						<span className="h-1 w-1 rounded-full bg-growth" />

						<span className="text-sm font-semibold text-heading">
							Business Leader
						</span>
					</div>
				</div>

				{/* Portrait area */}
				<div className="hero-enter hero-delay-2 relative mx-auto w-full min-w-0 max-w-sm lg:max-w-none">
					{/* Decorative background glow */}
					<div
						aria-hidden="true"
						className="absolute inset-4 rounded-full bg-accent/10 blur-3xl"
					/>

					{/* Portrait container */}
					<div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-2xl shadow-black/30">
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
						<div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
							<p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent sm:text-xs">
								The Patriotic Citizen
							</p>

							<p className="mt-2 font-display text-lg font-bold text-heading sm:text-xl">
								Sylvester Paulo Beka
							</p>
						</div>
					</div>

					{/* Decorative accent */}
					<div
						aria-hidden="true"
						className="absolute -bottom-3 -right-3 -z-10 h-24 w-24 rounded-2xl border border-accent/30 sm:-bottom-5 sm:-right-5 sm:h-32 sm:w-32"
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
