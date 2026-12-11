import Reveal from "../components/Reveal";
import Button from "../components/Button";

function PhoneIcon() {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.7"
			strokeLinecap="round"
			strokeLinejoin="round"
			className="h-5 w-5"
			aria-hidden="true"
		>
			<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z" />
		</svg>
	);
}

function FacebookIcon() {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="currentColor"
			className="h-5 w-5"
			aria-hidden="true"
		>
			<path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z" />
		</svg>
	);
}

function ArrowUpRightIcon() {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
			strokeLinecap="round"
			strokeLinejoin="round"
			className="h-4 w-4"
			aria-hidden="true"
		>
			<path d="M7 17 17 7M7 7h10v10" />
		</svg>
	);
}

const contacts = [
	{
		label: "Contact Number 01",
		value: "+971 56 105 3861",
		href: "tel:+971561053861",
		icon: PhoneIcon,
	},
	{
		label: "Contact Number 02",
		value: "+971 52 276 7141",
		href: "tel:+971522767141",
		icon: PhoneIcon,
	},
	{
		label: "Facebook Profile",
		value: "Visit Facebook Profile",
		href: "https://web.facebook.com/sylvester.paulo.363000",
		icon: FacebookIcon,
		external: true,
	},
];

function Contact() {
	return (
		<section
			id="contact"
			className="bg-surface px-6 py-24 sm:px-10 lg:px-16 lg:py-32"
		>
			<div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">
				{/* Contact introduction */}
				<Reveal direction="right">
					<div>
						<p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-growth">
							Investment & Partnerships
						</p>

						<h2 className="text-4xl font-bold leading-tight tracking-tight text-heading sm:text-5xl lg:text-6xl">
							Let's build{" "}
							<span className="text-accent">what's next.</span>
						</h2>

						<p className="mt-6 max-w-lg text-base leading-8 text-body sm:text-lg">
							I'm open to connecting with investors, entrepreneurs
							and organisations interested in exploring business
							opportunities, strategic partnerships and ideas with
							the potential to create meaningful value.
						</p>

						<p className="mt-5 max-w-lg text-base leading-8 text-body sm:text-lg">
							Whether you have an investment proposition, a
							collaboration in mind or simply want to start a
							professional conversation, I'd be glad to hear from
							you.
						</p>
					</div>
				</Reveal>

				{/* Contact details */}
				<Reveal direction="left" delay={150}>
					<div className="rounded-2xl border border-border bg-page p-8 sm:p-10">
						<p className="text-sm font-semibold uppercase tracking-[0.2em] text-growth">
							Start a Conversation
						</p>

						<h3 className="mt-4 text-2xl font-bold text-heading sm:text-3xl">
							Have an opportunity to discuss?
						</h3>

						<p className="mt-4 text-sm leading-7 text-body sm:text-base">
							Get in touch to explore investment interests,
							business partnerships or potential areas of
							collaboration.
						</p>

						<div className="mt-8">
							<Button href="#contact-details">
								Discuss an Opportunity
							</Button>
						</div>

						<div
							id="contact-details"
							className="mt-10 border-t border-border pt-8"
						>
							<p className="text-xs font-semibold uppercase tracking-[0.2em] text-body">
								Contact Information
							</p>

							<div className="mt-6 space-y-5">
								{contacts.map((contact) => {
									const Icon = contact.icon;

									return (
										<a
											key={contact.label}
											href={contact.href}
											target={
												contact.external
													? "_blank"
													: undefined
											}
											rel={
												contact.external
													? "noopener noreferrer"
													: undefined
											}
											className="group flex items-center gap-4"
										>
											<span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border text-accent transition-all duration-300 group-hover:border-accent group-hover:bg-accent/10">
												<Icon />
											</span>

											<div className="min-w-0 flex-1">
												<p className="text-xs text-body">
													{contact.label}
												</p>

												<p className="mt-1 break-words font-medium text-heading transition-colors duration-300 group-hover:text-accent">
													{contact.value}
												</p>
											</div>

											<span className="text-body opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
												<ArrowUpRightIcon />
											</span>
										</a>
									);
								})}
							</div>
						</div>
					</div>
				</Reveal>
			</div>
		</section>
	);
}

export default Contact;
