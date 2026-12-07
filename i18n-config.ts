export const i18n = {
  defaultLocale: "en",
  locales: ["en", "de"],
} as const;

export type Locale = (typeof i18n)["locales"][number];

/**
 * Locales that are live on the site. Others keep their dictionaries but are
 * not built, their URLs redirect to the default locale, and the language
 * switcher is hidden while only one is enabled.
 * To re-enable German, add "de" back here.
 */
export const enabledLocales: readonly Locale[] = ["en"];

export const isEnabledLocale = (locale: string): locale is Locale =>
  (enabledLocales as readonly string[]).includes(locale);
