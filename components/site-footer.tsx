import Image from "next/image";

import type { Dictionary } from "@/get-dictionary";

import { ScrollReveal } from "./scroll-reveal";

type SiteFooterProps = {
  dictionary: Dictionary;
};

function ContactField({
  label,
  placeholder,
  type = "text",
  className = "",
}: {
  label: string;
  placeholder: string;
  type?: "text" | "email" | "tel" | "textarea";
  className?: string;
}) {
  const inputClassName =
    "w-full border-b border-[#1a2241]/10 bg-transparent py-3 text-sm text-[#1a2241] outline-none placeholder:text-[#666]/70";

  return (
    <label className={`flex flex-col gap-3 ${className}`}>
      <span className="text-base font-medium uppercase tracking-[0.125em] text-[#1a2241]">
        {label}
      </span>
      {type === "textarea" ? (
        <textarea
          rows={3}
          placeholder={placeholder}
          className={`${inputClassName} min-h-[82px] resize-none`}
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          className={inputClassName}
        />
      )}
    </label>
  );
}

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
          className="h-auto w-[180px] opacity-25 sm:w-[220px] lg:w-[256px]"
        />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1440px] gap-12 px-6 py-16 md:px-12 md:py-20 lg:grid-cols-2 lg:gap-16 lg:px-16 lg:py-24">
        <ScrollReveal className="flex flex-col gap-10 lg:gap-12">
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

        <ScrollReveal direction="right" delay={100}>
          <div className="relative bg-white px-6 py-8 sm:px-8 sm:py-10">
            <div className="pointer-events-none absolute right-6 top-6 sm:-right-3 sm:-top-4">
              <Image
                src="/cross-icon.png"
                alt=""
                width={80}
                height={80}
                aria-hidden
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

            <form
              className="mt-10 flex flex-col gap-10"
              action="#"
              method="post"
            >
              <ContactField
                label={footer.form.nameLabel}
                placeholder={footer.form.namePlaceholder}
              />

              <div className="grid gap-10 sm:grid-cols-2 sm:gap-8">
                <ContactField
                  label={footer.form.phoneLabel}
                  placeholder={footer.form.phonePlaceholder}
                  type="tel"
                />
                <ContactField
                  label={footer.form.emailLabel}
                  placeholder={footer.form.emailPlaceholder}
                  type="email"
                />
              </div>

              <ContactField
                label={footer.form.messageLabel}
                placeholder={footer.form.messagePlaceholder}
                type="textarea"
              />

              <button
                type="submit"
                className="inline-flex h-14 w-[230px] items-center justify-center gap-3 bg-[#1a2241] text-[15.75px] font-medium uppercase tracking-[0.025em] text-white transition-opacity hover:opacity-90"
              >
                {footer.form.submit}
                <span aria-hidden className="text-base leading-none">
                  →
                </span>
              </button>
            </form>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
