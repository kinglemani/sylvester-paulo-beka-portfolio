function Button({
	children,
	href,
	variant = "primary",
	className = "",
	...props
}) {
	const baseStyles =
		"inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

	const variants = {
		primary: "bg-accent text-page hover:bg-growth hover:text-page  hover:-translate-y-1",

		secondary:
			"border border-border text-heading hover:border-accent hover:text-accent",
	};

	const styles = `${baseStyles} ${variants[variant]} ${className}`;

	if (href) {
		return (
			<a href={href} className={styles} {...props}>
				{children}
			</a>
		);
	}

	return (
		<button className={styles} {...props}>
			{children}
		</button>
	);
}

export default Button;
