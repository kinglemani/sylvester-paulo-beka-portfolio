import Reveal from "../components/Reveal";
import agribusinessImage from "../assets/images/agribusiness.webp";
import realEstateImage from "../assets/images/real-estate.webp";

const ventures = [
	{
		number: "01",
		name: "Billionaire Properties Ltd",
		role: "Founder, Sole Shareholder & CEO",
		subtitle: "Building possibilities.",
		description:
			"Founded and independently owned by Sylvester Paulo Beka, the company represents his entrepreneurial interests in the property sector.",
		category: "REAL ESTATE",
		image: realEstateImage,
		imageAlt:
			"Contemporary residential buildings in a landscaped development",
	},
	{
		number: "02",
		name: "Right Choice Furniture",
		role: "Co-founder & CEO",
		subtitle: "Creating spaces.",
		description:
			"A business venture in the furniture sector, bringing together entrepreneurship and an interest in the spaces people live and work in.",
		category: "FURNITURE",
		image: realEstateImage,
		imageAlt: "Contemporary interior space with modern furniture",
	},
	{
		number: "03",
		name: "S&P Agro Hub",
		role: "Co-founder & Managing Director",
		subtitle: "Growing opportunities.",
		description:
			"A venture in agribusiness, reflecting an interest in agricultural opportunities and their potential for economic growth.",
		category: "AGRIBUSINESS",
		image: agribusinessImage,
		imageAlt: "Rows of crops growing inside a commercial greenhouse",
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
							Three business ventures driven by an entrepreneurial
							outlook and an interest in creating opportunities
							across different sectors.
						</p>
					</div>
				</Reveal>

				{/* Venture cards */}
				<div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
					{ventures.map((venture, index) => (
						<Reveal
							key={venture.number}
							direction={index % 2 === 0 ? "left" : "right"}
							delay={index * 120}
						>
							<article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-page p-7 transition-all duration-500 hover:-translate-y-2 hover:border-accent/50 sm:p-8">
								<div className="-mx-7 -mt-7 mb-7 overflow-hidden sm:-mx-8 sm:-mt-8">
									<img
										src={venture.image}
										alt={venture.imageAlt}
										className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-105"
										loading="lazy"
										decoding="async"
									/>
								</div>

								<div className="mb-8 flex items-center justify-between gap-3">
									<span className="text-xs font-semibold tracking-widest text-growth">
										{venture.category}
									</span>

									<span className="font-display text-3xl font-bold text-white/10 transition-colors duration-300 group-hover:text-accent/40">
										{venture.number}
									</span>
								</div>

								<div className="flex flex-1 flex-col">
									<h3 className="font-display text-2xl font-bold leading-tight text-heading sm:text-3xl">
										{venture.name}
									</h3>

									<p className="mt-3 text-sm font-semibold text-accent">
										{venture.role}
									</p>

									<p className="mt-5 text-lg font-medium text-heading">
										{venture.subtitle}
									</p>

									<p className="mt-3 text-sm leading-7 text-body">
										{venture.description}
									</p>
								</div>

								<div className="mt-8 h-px w-full bg-border transition-colors duration-300 group-hover:bg-accent/50" />
							</article>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
}

export default Ventures;
