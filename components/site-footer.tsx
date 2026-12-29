import Image from "next/image";

import type { Dictionary } from "@/get-dictionary";

import { ContactForm } from "./contact-form";
import { ScrollReveal } from "./scroll-reveal";

type SiteFooterProps = {
  dictionary: Dictionary;
};

export function SiteFooter({ dictionary }: SiteFooterProps) {
  const { footer, common } = dictionary;

  return (
    <footer id="contact" className="relative overflow-hidden bg-[#1a2241]">
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 opacity-10">
        <Image
          src="/subtitle-logo.png"
          alt=""
          fill
          aria-hidden
          className="object-contain"
        />
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0">
        <Image
          src="/cross-big.png"
          alt=""
          width={256}
          height={241}
          aria-hidden
          className="h-auto w-[160px] sm:w-[220px] lg:w-[256px]"
        />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1440px] gap-12 px-6 py-16 md:px-12 md:py-20 lg:grid-cols-2 lg:gap-16 lg:px-16 lg:py-24">
        <ScrollReveal className="order-2 flex flex-col gap-10 pb-24 sm:pb-0 lg:order-1 lg:gap-12">
          <div className="relative h-10 w-[161px] shrink-0 md:h-14 md:w-[225px]">
            <Image
              src="/footer/six10-logo-footer.png"
              alt={common.logoAlt}
              fill
              className="object-contain object-left"
              sizes="225px"
            />
          </div>

          <ScrollReveal delay={80}>
            <div>
              <p className="text-xl font-medium uppercase tracking-[0.06em] text-white/60">
                {footer.addressLabel}
              </p>
              <div className="mt-4 flex gap-2">
                <span aria-hidden className="mt-2 h-3 w-3 shrink-0 bg-white" />
                <address className="not-italic text-xl leading-[30px] text-white/80 sm:text-2xl">
                  {footer.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={140}>
            <div>
              <p className="text-xl font-medium uppercase tracking-[0.06em] text-white/60">
                {footer.contactLabel}
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <span aria-hidden className="h-3 w-3 shrink-0 bg-white" />
                  <a
                    href={`tel:${footer.phone.replace(/\s/g, "")}`}
                    className="text-xl text-white/80 transition-opacity hover:opacity-80 sm:text-2xl"
                  >
                    {footer.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <span aria-hidden className="h-3 w-3 shrink-0 bg-white" />
                  <a
                    href={`mailto:${footer.email}`}
                    className="text-xl text-white/80 transition-opacity hover:opacity-80 sm:text-2xl"
                  >
                    {footer.email}
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </ScrollReveal>

        <ScrollReveal
          direction="right"
          delay={100}
          className="order-1 lg:order-2"
        >
          <div className="relative bg-white px-6 py-8 sm:px-8 sm:py-10">
            <div className="pointer-events-none absolute -right-3 -top-3 sm:-right-3 sm:-top-4">
              <Image
                src="/cross-icon.png"
                alt=""
                width={80}
                height={80}
                aria-hidden
                className="h-16 w-16 sm:h-20 sm:w-20"
              />
            </div>

            <div className="border-b border-dashed border-[#bcbcbc] pb-5">
              <h2 className="text-4xl font-medium leading-tight tracking-[-0.028em] sm:text-[48px] sm:leading-[74px]">
                <span className="text-[#1a2241]">
                  {footer.form.headline.part1}
                </span>
                <span className="text-[#bbb]">
                  {footer.form.headline.part2}
                </span>
              </h2>
            </div>

            <ContactForm form={footer.form} />
          </div>
        </ScrollReveal>
      </div>

      <a href="https://www.bullseyegcc.com/" hidden>
        Bullseye
      </a>
    </footer>
  );
}
