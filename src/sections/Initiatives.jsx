import Reveal from "../components/Reveal";
import youthImage from "../assets/images/initiatives-youth.webp";
import communityImage from "../assets/images/initiatives-community.webp";
import economicImage from "../assets/images/initiatives-economic.webp";

const initiatives = [
	{
		number: "01",
		title: "Youth Empowerment",
		description:
			"Advocating for opportunities that help young people develop practical skills, embrace entrepreneurship and take an active role in shaping their futures.",
		tag: "YOUTH DEVELOPMENT",
		image: youthImage,
		imageAlt: "Young people participating in a practical skills workshop",
	},
	{
		number: "02",
		title: "Community Development",
		description:
			"Encouraging civic participation, collaboration and shared responsibility as important foundations for stronger, more engaged communities.",
		tag: "COMMUNITY",
		image: communityImage,
		imageAlt: "Community members collaborating on a development activity",
	},
	{
		number: "03",
		title: "Economic Opportunity",
		description:
			"Supporting a vision where entrepreneurship, investment and employment opportunities contribute to sustainable economic participation and growth.",
		tag: "ECONOMIC GROWTH",
		image: economicImage,
		imageAlt: "Young entrepreneurs participating in a business workshop",
	},
];

function Initiatives() {
	return (
		<section
			id="initiatives"
			className="bg-surface px-6 py-24 sm:px-10 lg:px-16 lg:py-32"
		>
			<div className="mx-auto max-w-7xl">
				{/* Section heading */}
				<Reveal>
					<div className="mb-16 max-w-3xl">
						<p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-growth">
							Initiatives & Community Impact
						</p>

						<h2 className="font-display text-4xl font-bold leading-tight text-heading sm:text-5xl lg:text-6xl">
							Progress that reaches people.
						</h2>

						<p className="mt-6 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
							Development is about more than ambition. It is about
							creating an environment where people can build
							skills, pursue opportunities and participate in
							shaping their communities.
						</p>
					</div>
				</Reveal>

				{/* Areas of interest */}
				<div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
					{initiatives.map((initiative, index) => (
						<Reveal
							key={initiative.number}
							direction="up"
							delay={index * 120}
						>
							<article className="group flex h-full flex-col rounded-2xl border border-border bg-page p-8 transition-all duration-500 hover:-translate-y-2 hover:border-accent/50 sm:p-9">
								<div className="-mx-8 -mt-8 mb-8 overflow-hidden rounded-t-2xl sm:-mx-9 sm:-mt-9">
									<img
										src={initiative.image}
										alt={initiative.imageAlt}
										className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
										loading="lazy"
										decoding="async"
									/>
								</div>

								<div className="mb-12 flex items-center justify-between gap-3">
									<span className="text-xs font-semibold tracking-widest text-growth">
										{initiative.tag}
									</span>

									<span className="font-display text-2xl font-bold text-white/10 transition-colors duration-300 group-hover:text-accent/40">
										{initiative.number}
									</span>
								</div>

								<div className="mt-auto">
									<h3 className="font-display text-2xl font-bold text-heading sm:text-3xl">
										{initiative.title}
									</h3>

									<p className="mt-5 leading-relaxed text-body">
										{initiative.description}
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

export default Initiatives;
