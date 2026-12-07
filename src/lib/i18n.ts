import { en, type Dictionary } from "@/dictionaries/en";
import { tr } from "@/dictionaries/tr";

export const locales = ["tr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

const dictionaries: Record<Locale, Dictionary> = { en, tr };

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang];
}
