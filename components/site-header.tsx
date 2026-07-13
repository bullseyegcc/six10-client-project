import Image from "next/image";

type SiteHeaderProps = {
  logoAlt: string;
  menuLabel: string;
};

export function SiteHeader({ logoAlt, menuLabel }: SiteHeaderProps) {
  return (
    <header className="header-enter absolute inset-x-0 top-0 z-20 bg-[#1A2241] border-b-[0.1px] border-white">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-4 md:px-12 lg:px-16">
        <Image
          src="/six10-logo.png"
          alt={logoAlt}
          width={141}
          height={35}
          priority
          className="h-7 w-auto md:h-8"
        />

        <button
          type="button"
          className="flex items-center justify-center transition-opacity hover:opacity-80"
          aria-label={menuLabel}
        >
          <Image
            src="/humburger-logo.png"
            alt=""
            width={52}
            height={52}
            aria-hidden
            className="h-7 w-7 md:h-8 md:w-8"
          />
        </button>
      </div>
    </header>
  );
}
