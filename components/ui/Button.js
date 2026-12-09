import Link from "next/link";

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 text-center hover:-translate-y-0.5 active:translate-y-0";
  const styles = {
    primary: "bg-[var(--brand)] text-white shadow-sm shadow-red-600/20 hover:bg-[var(--brand-dark)] hover:shadow-md hover:shadow-red-600/25",
    outline:
      "border border-[var(--brand)] text-[var(--brand)] hover:bg-[var(--brand)] hover:text-white",
    light: "bg-white text-slate-900 shadow-sm hover:bg-slate-100",
  };

  const classes = `${base} ${styles[variant]} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}