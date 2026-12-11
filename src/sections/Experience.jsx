import Reveal from "../components/Reveal";

const experiences = [
	{
		period: "01",
		category: "REAL ESTATE",
		title: "Billionaire Properties Ltd",
		description:
			"Founded and independently owned by Sylvester Paulo Beka, who leads the company as its CEO.",
		status: "Founder, Sole Shareholder & CEO",
	},
	{
		period: "02",
		category: "FURNITURE",
		title: "Right Choice Furniture",
		description:
			"Co-founder and CEO, bringing an entrepreneurial perspective to the furniture business.",
		status: "Co-founder & CEO",
	},
	{
		period: "03",
		category: "AGRIBUSINESS",
		title: "S&P Agro Hub",
		description:
			"Co-founder and Managing Director, contributing to the leadership of an agribusiness venture.",
		status: "Co-founder & Managing Director",
	},
	{
		period: "04",
		category: "CIVIC LEADERSHIP",
		title: "Nzika Coalition",
		description:
			"Serving in a leadership capacity focused on resources and mobilisation within the coalition.",
		status: "Director of Resources and Mobilisation",
	},
];

function Experience() {
	return (
		<section
			id="experience"
			className="bg-page px-6 py-24 sm:px-10 lg:px-16 lg:py-32"
		>
			<div className="mx-auto max-w-7xl">
				<Reveal>
					<div className="mb-16 max-w-2xl">
						<p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-growth">
							Professional Journey
						</p>

						<h2 className="text-3xl font-bold leading-tight tracking-tight text-heading sm:text-4xl lg:text-5xl">
							A journey shaped by{" "}
							<span className="text-accent">purpose.</span>
						</h2>

						<p className="mt-6 text-base leading-8 text-body sm:text-lg">
							An overview of Sylvester Paulo Beka's business
							ventures and leadership involvement across different
							sectors.
						</p>
					</div>
				</Reveal>

				<div className="relative">
					{/* Timeline line */}
					<div className="absolute bottom-8 left-[19px] top-8 w-px bg-border sm:left-[27px]" />

					<div className="space-y-10">
						{experiences.map((experience, index) => (
							<Reveal
								key={experience.period}
								direction="up"
								delay={index * 120}
							>
								<article className="relative grid grid-cols-[40px_1fr] gap-5 sm:grid-cols-[56px_1fr] sm:gap-8">
									{/* Timeline marker */}
									<div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-page text-xs font-bold text-accent sm:h-14 sm:w-14">
										{experience.period}
									</div>

									{/* Content */}
									<div className="rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 sm:p-8">
										<p className="mb-3 text-xs font-semibold tracking-[0.2em] text-growth">
											{experience.category}
										</p>

										<h3 className="text-xl font-bold text-heading sm:text-2xl">
											{experience.title}
										</h3>

										<p className="mt-4 text-sm leading-7 text-body sm:text-base">
											{experience.description}
										</p>

										<div className="mt-6 inline-flex max-w-full rounded-full border border-border px-4 py-2 text-xs font-medium leading-relaxed text-body">
											{experience.status}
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

export default Experience;
