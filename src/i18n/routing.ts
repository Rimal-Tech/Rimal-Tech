import { defineRouting } from "next-intl/routing";

// To add a language: add it here, then create messages/<locale>.json.
const languages = {
  ar: { label: "العربية", dir: "rtl" },
  en: { label: "English", dir: "ltr" },
} as const;

export type Locale = keyof typeof languages;

export const routing = defineRouting({
  locales: Object.keys(languages) as Locale[],
  defaultLocale: "ar",
});

export function getLanguage(locale: Locale) {
  return languages[locale];
}
