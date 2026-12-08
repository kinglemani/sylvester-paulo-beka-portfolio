import Reveal from "../components/Reveal";
import agribusinessImage from "../assets/images/agribusiness.webp";
import realEstateImage from "../assets/images/real-estate.webp";

const ventures = [
	{
		number: "01",
		name: "Agribusiness",
		subtitle: "Growing opportunities.",
		description:
			"Exploring agricultural opportunities that support sustainable growth, economic participation and long-term value creation.",
		category: "AGRICULTURE",
		image: agribusinessImage,
		imageAlt: "Rows of crops growing inside a commercial greenhouse",
	},
	{
		number: "02",
		name: "Real Estate",
		subtitle: "Building possibilities.",
		description:
			"Focused on the potential of property investment and development to create lasting value and meaningful opportunities.",
		category: "PROPERTY & DEVELOPMENT",
		image: realEstateImage,
		imageAlt:
			"Contemporary residential buildings in a landscaped development",
	},
];

function Ventures() {
	return (
		<section
			id="ventures"
			className="bg-surface px-6 py-24 sm:px-10 lg:px-16 lg:py-32"
		>
			<div className="mx-auto max-w-7xl">
				{/* Section heading */}
				<Reveal>
					<div className="mb-14 max-w-2xl">
						<p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-growth">
							Business Ventures
						</p>

						<h2 className="font-display text-4xl font-bold leading-tight text-heading sm:text-5xl">
							Building with purpose.
						</h2>

						<p className="mt-5 text-base leading-relaxed text-body sm:text-lg">
							Exploring opportunities, creating value and
							contributing to sustainable economic growth.
						</p>
					</div>
				</Reveal>

				{/* Venture cards */}
				<div className="grid grid-cols-1 gap-7 md:grid-cols-2">
					{ventures.map((venture, index) => (
						<Reveal
							key={venture.number}
							direction={index === 0 ? "left" : "right"}
							delay={index * 150}
						>
							<article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-page p-8 transition-all duration-500 hover:-translate-y-2 hover:border-accent/50 sm:p-10">
								<div className="-mx-8 -mt-8 mb-8 overflow-hidden sm:-mx-10 sm:-mt-10">
									<img
										src={venture.image}
										alt={venture.imageAlt}
										className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-105"
										loading="lazy"
										decoding="async"
									/>
								</div>

								<div className="mb-12 flex items-center justify-between">
									<span className="text-sm font-semibold tracking-widest text-growth">
										{venture.category}
									</span>

									<span className="font-display text-3xl font-bold text-white/10 transition-colors duration-300 group-hover:text-accent/40">
										{venture.number}
									</span>
								</div>

								<div className="mt-auto">
									<h3 className="font-display text-3xl font-bold text-heading sm:text-4xl">
										{venture.name}
									</h3>

									<p className="mt-3 text-lg font-medium text-accent">
										{venture.subtitle}
									</p>

									<p className="mt-5 max-w-lg text-base leading-relaxed text-body">
										{venture.description}
									</p>
								</div>

								<div className="mt-9 h-px w-full bg-border transition-colors duration-300 group-hover:bg-accent/50" />
							</article>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
}

export default Ventures;
