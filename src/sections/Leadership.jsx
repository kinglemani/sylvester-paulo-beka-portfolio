import Reveal from "../components/Reveal";

const leadershipAreas = [
	{
		number: "01",
		title: "Resources & Mobilisation",
		description:
			"Serving as Director of Resources and Mobilisation at Nzika Coalition, with a leadership role focused on resources and mobilisation.",
	},
	{
		number: "02",
		title: "Civic Engagement",
		description:
			"An interest in responsible citizenship, constructive dialogue and active participation in matters that shape society.",
	},
	{
		number: "03",
		title: "Public Participation",
		description:
			"Valuing collaboration, shared responsibility and opportunities for people to contribute to conversations about societal progress.",
	},
];

function Leadership() {
	return (
		<section
			id="leadership"
			className="bg-page px-6 py-24 sm:px-10 lg:px-16 lg:py-32"
		>
			<div className="mx-auto max-w-7xl">
				{/* Section introduction */}
				<Reveal>
					<div className="mb-16 max-w-3xl">
						<p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-growth">
							Leadership & Public Service
						</p>

						<h2 className="font-display text-4xl font-bold leading-tight text-heading sm:text-5xl lg:text-6xl">
							Leadership beyond business.
						</h2>

						<p className="mt-6 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
							Leadership also means taking responsibility beyond
							the business environment and engaging with the
							issues that shape society.
						</p>
					</div>
				</Reveal>

				{/* Editorial content */}
				<div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
					{/* Left column */}
					<Reveal direction="left">
						<div className="lg:sticky lg:top-32">
							<span className="mb-6 block text-7xl font-bold text-accent/20 sm:text-8xl">
								SPB
							</span>

							<p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-growth">
								Confirmed Leadership Role
							</p>

							<h3 className="font-display text-2xl font-semibold leading-snug text-heading sm:text-3xl">
								Director of Resources and Mobilisation
							</h3>

							<p className="mt-3 text-lg font-medium text-accent">
								Nzika Coalition
							</p>

							<p className="mt-5 leading-relaxed text-body">
								Alongside his entrepreneurial pursuits,
								Sylvester holds a leadership position at Nzika
								Coalition, reflecting his involvement in civic
								and organisational leadership.
							</p>
						</div>
					</Reveal>

					{/* Right column */}
					<div className="space-y-0">
						{leadershipAreas.map((area, index) => (
							<Reveal
								key={area.number}
								direction="right"
								delay={index * 120}
							>
								<article className="group border-t border-border py-8 transition-colors duration-300 hover:border-accent/60 sm:py-10">
									<div className="flex gap-6 sm:gap-9">
										<span className="pt-1 text-sm font-semibold text-growth">
											{area.number}
										</span>

										<div>
											<h3 className="font-display text-2xl font-semibold text-heading transition-colors duration-300 group-hover:text-accent sm:text-3xl">
												{area.title}
											</h3>

											<p className="mt-4 max-w-xl leading-relaxed text-body">
												{area.description}
											</p>
										</div>
									</div>
								</article>
							</Reveal>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}

export default Leadership;
