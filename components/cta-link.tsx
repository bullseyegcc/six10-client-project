import Link from "next/link";

type CtaLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "light" | "dark";
  className?: string;
};

const variantStyles = {
  light: {
    root: "bg-white text-[#282828]",
    divider: "md:border-[#d9d9d9]",
  },
  dark: {
    root: "bg-[#1a2241] text-white",
    divider: "md:border-white/25",
  },
} as const;

export function CtaLink({
  href,
  children,
  variant = "light",
  className = "",
}: CtaLinkProps) {
  const styles = variantStyles[variant];

  return (
    <Link
      href={href}
      className={`group inline-flex h-14 min-w-[200px] items-stretch overflow-hidden text-[15.75px] font-medium uppercase tracking-[0.025em] transition-opacity duration-300 hover:opacity-90 ${styles.root} ${className}`}
    >
      <span className="flex flex-1 items-center justify-center gap-3 px-6 py-3 text-center leading-none md:justify-center md:gap-0 md:px-8">
        <span>{children}</span>
        <span
          aria-hidden
          className="text-base leading-none md:hidden"
        >
          →
        </span>
      </span>
      <span
        aria-hidden
        className={`hidden aspect-square h-full w-14 shrink-0 items-center justify-center border-l text-base leading-none transition-transform duration-300 group-hover:translate-x-0.5 md:flex ${styles.divider}`}
      >
        →
      </span>
    </Link>
  );
}
