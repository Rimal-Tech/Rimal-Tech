"use client";

import { ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { scrollToSection } from "@/lib/scroll";

export function BackToTop() {
  const t = useTranslations("Footer");

  return (
    <button
      type="button"
      onClick={() => scrollToSection("main")}
      className="group ms-auto flex h-11 items-center gap-2.5 rounded-full border border-line ps-5 pe-4 text-sm font-medium transition-colors duration-300 hover:border-sand sm:ms-3"
    >
      {t("top")}
      <ArrowUp className="size-4 text-gold-text transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  );
}
