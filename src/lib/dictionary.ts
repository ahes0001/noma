import { en, type Dictionary } from "@/content/en";
import { ar } from "@/content/ar";

const dictionaries: Record<Locale, Dictionary> = {
  en,
  // The Arabic dictionary has the same keys and shape as the English one.
  // We cast because the literal string values differ while the structure is identical.
  ar: ar as unknown as Dictionary,
};

export type Locale = "en" | "ar";

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}

export function getLocaleFromPath(lang: string): Locale {
  return lang === "ar" ? "ar" : "en";
}

