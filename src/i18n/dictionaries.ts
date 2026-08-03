import en from "./en";
import de from "./de";
import type { Locale } from "./types";

export const dictionaries = { en, de };

export const locales: Locale[] = ["en", "de"];

export const localeLabels: Record<Locale, string> = {
  en: "English",
  de: "Deutsch",
};

export type { Locale, Dictionary } from "./types";
