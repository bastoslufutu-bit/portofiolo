export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = { en: "English", fr: "Français" };
export const ogLocales: Record<Locale, string> = { en: "en_US", fr: "fr_FR" };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Texte traduit : une valeur par langue. */
export type L<T = string> = Record<Locale, T>;

export const siteUrl = "https://vincentlufutu.netlify.app";
