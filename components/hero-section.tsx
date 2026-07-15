import type { Dictionary } from "@/get-dictionary";
import type { Locale } from "@/i18n-config";

import { HeroAnimatedContent } from "./hero-animated-content";
import { SiteHeader } from "./site-header";

type HeroSectionProps = {
  dictionary: Dictionary;
  locale: Locale;
};

export function HeroSection({ dictionary, locale }: HeroSectionProps) {
  const { common, hero, footer } = dictionary;

  return (
    <section
      id="top"
      className="relative min-h-[75svh] overflow-hidden bg-black md:min-h-screen"
    >
      <div className="pointer-events-none absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="hero-video-enter absolute top-[10%] left-[60%] h-[65vh] w-[105vw] scale-300 object-center sm:object-cover sm:object-right-bottom opacity-200 sm:h-[70vh] sm:w-[70vw] lg:top-[40%] lg:left-[45%] lg:h-[120vh] lg:w-[96vw] lg:scale-150 saturate-[0%]"
          aria-hidden
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1428] via-[#0a1428]/85 to-[#0a1428]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1428]/60 via-transparent to-[#0a1428]/30" />
      </div>

      <SiteHeader
        logoAlt={common.logoAlt}
        locale={locale}
        languageLabel={common.languageLabel}
        menuLabel={common.menuLabel}
        menuTitle={common.menuTitle}
        menuCloseLabel={common.menuCloseLabel}
        menuItems={common.menuItems}
        contactLabel={footer.contactLabel}
        phone={footer.phone}
        email={footer.email}
      />

      <div className="relative z-10 mx-auto flex min-h-[75svh] w-full max-w-[1440px] flex-col justify-end px-6 pb-18 pt-28 md:min-h-screen md:px-12 md:pb-16 md:pt-32 lg:px-16 lg:pb-24">
        <HeroAnimatedContent
          locale={locale}
          headline={hero.headline}
          description={hero.description}
          cta={hero.cta}
        />
      </div>
    </section>
  );
}
