import Reveal from "../components/Reveal";
import aboutPhoto from "../assets/images/about-photo.webp";

const values = [
	{
		number: "01",
		title: "Entrepreneurship",
		description:
			"Building and exploring business opportunities through ventures in property, furniture and agribusiness.",
	},
	{
		number: "02",
		title: "Leadership",
		description:
			"Taking on leadership responsibilities across business and civic engagement, with an interest in meaningful participation.",
	},
	{
		number: "03",
		title: "Opportunity",
		description:
			"Championing ambition, strategic partnerships and opportunities that can contribute to economic and community development.",
	},
];

function About() {
	return (
		<section
			id="about"
			className="relative overflow-hidden bg-page px-6 py-28 lg:px-10 lg:py-36"
		>
			<div className="mx-auto max-w-7xl">
				{/* Section introduction */}
				<div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
					{/* About image */}
					<Reveal direction="left">
						<div className="relative mx-auto w-full max-w-lg">
							<div className="absolute -left-4 -top-4 h-32 w-32 rounded-tl-2xl border-l border-t border-accent/50" />

							<div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-surface">
								<img
									src={aboutPhoto}
									alt="A professional portrait representing Sylvester Paulo Beka"
									className="h-full w-full object-cover"
									loading="lazy"
									decoding="async"
								/>
							</div>

							<div className="absolute -bottom-4 -right-4 -z-10 h-32 w-32 rounded-br-2xl border-b border-r border-growth/50" />
						</div>
					</Reveal>

					<div>
						<Reveal>
							<span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-accent">
								<span className="h-px w-8 bg-accent" />
								About Me
							</span>
						</Reveal>

						<Reveal delay={150}>
							<h2 className="mt-7 max-w-xl font-display text-4xl font-bold leading-tight tracking-tight text-heading sm:text-5xl lg:text-6xl">
								Beyond the
								<span className="block text-accent">
									titles.
								</span>
							</h2>
						</Reveal>

						<div className="lg:pt-12">
							<Reveal delay={200}>
								<p className="text-lg leading-9 text-heading">
									Based in Rashidiya, Dubai, Sylvester Paulo
									Beka is a young Malawian entrepreneur and
									investor with interests spanning business,
									leadership and community development.
								</p>
							</Reveal>

							<Reveal delay={300}>
								<p className="mt-6 leading-8 text-body">
									He is the Founder, Sole Shareholder and CEO
									of Billionaire Properties Ltd, Co-founder
									and CEO of Right Choice Furniture, and
									Co-founder and Managing Director of S&P Agro
									Hub. Across these ventures, he continues to
									pursue his entrepreneurial ambitions and
									explore opportunities for growth.
								</p>
							</Reveal>

							<Reveal delay={400}>
								<p className="mt-6 leading-8 text-body">
									Beyond business, he serves as Director of
									Resources and Mobilisation at Nzika
									Coalition. His broader interests include
									strategic partnerships, investment and
									creating opportunities that contribute to
									meaningful development.
								</p>
							</Reveal>
						</div>
					</div>
				</div>

				{/* Divider */}
				<div className="my-20 h-px w-full bg-white/10" />

				{/* Values */}
				<div className="mb-12">
					<Reveal>
						<p className="text-sm font-semibold uppercase tracking-[0.2em] text-growth">
							What matters
						</p>
					</Reveal>

					<Reveal delay={150}>
						<h3 className="mt-4 font-display text-3xl font-bold text-heading sm:text-4xl">
							Principles that shape the vision.
						</h3>
					</Reveal>
				</div>

				<div className="grid gap-5 md:grid-cols-3">
					{values.map((value, index) => (
						<Reveal key={value.number} delay={index * 150}>
							<article className="group h-full rounded-2xl border border-white/10 bg-surface/60 p-7 transition-all duration-300 hover:-translate-y-2 hover:border-accent/40 hover:bg-surface sm:p-9">
								<span className="font-display text-sm font-bold text-accent">
									{value.number}
								</span>

								<h4 className="mt-8 font-display text-xl font-bold text-heading">
									{value.title}
								</h4>

								<p className="mt-4 text-sm leading-7 text-body">
									{value.description}
								</p>

								<div className="mt-8 h-1 w-10 rounded-full bg-growth transition-all duration-300 group-hover:w-16" />
							</article>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
}

export default About;
