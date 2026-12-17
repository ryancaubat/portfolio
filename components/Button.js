import Link from "next/link";

const variants = {
  primary: "bg-accent text-black",
  outline: "bg-card text-ink",
};

// Renders a link when it gets an href, otherwise a real button.
export default function Button({ href, variant = "primary", children, ...rest }) {
  const className = `inline-block border-2 border-ink px-6 py-3 font-bold transition-all duration-150 hover:-translate-y-1 hover:shadow-[0_6px_0_var(--ink)] active:translate-y-0 active:shadow-none ${variants[variant]}`;

  if (href) {
    return (
      <Link href={href} className={className} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={className} {...rest}>
      {children}
    </button>
  );
}
