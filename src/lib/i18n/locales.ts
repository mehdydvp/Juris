export type Locale = "ar" | "fr";

export const locales: Locale[] = ["fr", "ar"];

export const localeNames: Record<Locale, string> = {
  ar: "العربية",
  fr: "Français",
};

export const defaultLocale: Locale = "fr";

export const rtlLocales: Locale[] = ["ar"];

export function isRtl(locale: Locale): boolean {
  return rtlLocales.includes(locale);
}
