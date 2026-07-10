import Image from "next/image";

type SectionSubtitleProps = {
  label: string;
  className?: string;
};

export function SectionSubtitle({ label, className = "" }: SectionSubtitleProps) {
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
      <span className="text-sm font-light lowercase tracking-wide text-[#1a2241]">
        {label}
      </span>
    </div>
  );
}
