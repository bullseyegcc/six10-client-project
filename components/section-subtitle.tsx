import Image from "next/image";

type SectionSubtitleProps = {
  label: string;
  className?: string;
  variant?: "default" | "large";
};

export function SectionSubtitle({
  label,
  className = "",
  variant = "default",
}: SectionSubtitleProps) {
  const labelClassName =
    variant === "large"
      ? "text-[28px] font-normal lowercase tracking-[-0.055em] text-[#646363]"
      : "text-sm font-light lowercase tracking-wide text-[#1a2241]";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Image
        src="/subtitle-logo.png"
        alt=""
        width={23}
        height={23}
        aria-hidden
        className="h-[23px] w-[23px] shrink-0"
      />
      <span className={labelClassName}>{label}</span>
    </div>
  );
}
