import Reveal from "../components/Reveal";
import Button from "../components/Button";

function Contact() {
	return (
		<section
			id="contact"
			className="bg-surface px-6 py-24 sm:px-10 lg:px-16 lg:py-32"
		>
			<div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">
				<Reveal direction="right">
					<div>
						<p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-growth">
							Get In Touch
						</p>

						<h2 className="text-4xl font-bold leading-tight tracking-tight text-heading sm:text-5xl lg:text-6xl">
							Let's create something{" "}
							<span className="text-accent">meaningful.</span>
						</h2>

						<p className="mt-6 max-w-lg text-base leading-8 text-body sm:text-lg">
							Whether it's a business opportunity, a collaboration
							or a conversation about creating positive change,
							I'd be glad to connect.
						</p>
					</div>
				</Reveal>

				<Reveal direction="left" delay={150}>
					<div className="rounded-2xl border border-border bg-page p-8 sm:p-10">
						<p className="text-sm font-semibold uppercase tracking-[0.2em] text-growth">
							Start a Conversation
						</p>

						<h3 className="mt-4 text-2xl font-bold text-heading sm:text-3xl">
							Have an idea in mind?
						</h3>

						<p className="mt-4 text-sm leading-7 text-body sm:text-base">
							Reach out to discuss opportunities, partnerships and
							shared interests.
						</p>

						<div className="mt-8">
							<Button href="#contact-details">
								Get In Touch
							</Button>
						</div>

						<div
							id="contact-details"
							className="mt-10 border-t border-border pt-8"
						>
							<p className="text-xs font-semibold uppercase tracking-[0.2em] text-body">
								Contact Information
							</p>

							<p className="mt-4 text-sm leading-7 text-body">
								Official contact details will be added after
								confirmation with the client.
							</p>
						</div>
					</div>
				</Reveal>
			</div>
		</section>
	);
}

export default Contact;
