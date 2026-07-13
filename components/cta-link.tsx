import Link from "next/link";

type CtaLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "light" | "dark";
  className?: string;
};

const variantStyles = {
  light: "bg-white text-[#0a1428]",
  dark: "bg-[#1a2241] text-white",
} as const;

export function CtaLink({
  href,
  children,
  variant = "light",
  className = "",
}: CtaLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-3 px-9 py-5 text-xs font-normal tracking-[0.2em] transition-all duration-300 hover:translate-x-0.5 hover:opacity-90 sm:text-sm ${variantStyles[variant]} ${className}`}
    >
      {children}
      <span aria-hidden className="text-base leading-none">
        →
      </span>
    </Link>
  );
}
