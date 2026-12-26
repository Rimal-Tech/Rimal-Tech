"use client";

import { Languages, Moon, Sun } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { getLanguage, routing } from "@/i18n/routing";
import { transitionTo } from "@/lib/page-transition";
import { toggleTheme } from "@/lib/theme";

const control =
  "grid size-11 place-items-center rounded-full transition-colors duration-300 hover:bg-foreground/10";

export function ThemeToggle() {
  const t = useTranslations("Navigation");

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={t("toggleTheme")}
      title={t("toggleTheme")}
      className={`${control} overflow-hidden *:col-start-1 *:row-start-1 *:size-[1.15rem] *:transition-[rotate,translate,opacity] *:duration-500 *:ease-out-expo`}
    >
      <Sun className="light:translate-y-8 light:rotate-90 light:opacity-0" />
      <Moon className="dark:-translate-y-8 dark:-rotate-90 dark:opacity-0" />
    </button>
  );
}

export function useLanguageSwitch() {
  const current = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  // With two languages this is simply the other one. Give each its own entry
  // in a menu when a third is added.
  const next =
    routing.locales.find((locale) => locale !== current) ??
    routing.defaultLocale;

  return {
    locale: next,
    label: getLanguage(next).label,
    switchLanguage: () =>
      transitionTo(() => router.replace(pathname, { locale: next })),
  };
}

export function LanguageSwitcher() {
  const t = useTranslations("Navigation");
  const { locale, label, switchLanguage } = useLanguageSwitch();

  return (
    <button
      type="button"
      lang={locale}
      onClick={switchLanguage}
      aria-label={t("switchLanguage")}
      className="flex h-11 items-center gap-2 rounded-full px-3 text-sm font-medium transition-colors duration-300 hover:bg-foreground/10"
    >
      <Languages className="size-[1.15rem]" />
      {label}
    </button>
  );
}
