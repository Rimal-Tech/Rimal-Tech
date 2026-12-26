import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { type Colors, designTokens, readableOn } from "@/lib/palettes";

// A small page wearing the palette: a navbar, a headline, buttons and a card.
// It's a picture of a page, so screen readers skip it.
export function PaletteSample({
  colors,
  className = "",
}: {
  colors: Colors;
  className?: string;
}) {
  const t = useTranslations("Palettes.sample");
  const style = {
    ...designTokens(colors),
    "--soft": colors.secondary,
    "--on-soft": readableOn(colors.secondary),
    "--on-accent": readableOn(colors.accent),
  } as CSSProperties;

  return (
    <div
      aria-hidden="true"
      style={style}
      className={`@container flex flex-col overflow-hidden bg-(--bg) text-(--text) transition-colors duration-500 select-none **:transition-colors **:duration-500 ${className}`}
    >
      <div className="flex h-11 shrink-0 items-center gap-3 border-b border-(--text)/10 px-4 text-xs">
        <span className="flex items-center gap-1.5 text-sm font-bold">
          <span className="size-3 rounded-full bg-(--accent)" />
          {t("brand")}
        </span>
        <span className="ms-auto text-(--secondary) hover:text-(--primary)">
          {t("shop")}
        </span>
        <span className="text-(--secondary) hover:text-(--primary) @max-[17rem]:hidden">
          {t("about")}
        </span>
        <span className="rounded-md bg-(--primary) px-2.5 py-1 font-semibold text-(--on-primary)">
          {t("join")}
        </span>
      </div>
      <div className="grid flex-1 grid-cols-[1.25fr_1fr] items-center gap-4 p-4">
        <div>
          <p className="text-lg leading-snug font-bold @sm:text-2xl">
            {t("title")}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-(--secondary)">
            {t("text")}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5 text-xs font-semibold">
            <span className="rounded-lg bg-(--primary) px-3 py-1.5 text-(--on-primary) hover:opacity-85">
              {t("order")}
            </span>
            <span className="rounded-lg bg-(--soft) px-3 py-1.5 text-(--on-soft) hover:opacity-85">
              {t("menu")}
            </span>
          </div>
        </div>
        <div className="w-full max-w-36 justify-self-end rounded-xl bg-(--card) p-2.5 shadow-[0_10px_24px_-14px_rgb(0_0_0/0.45)]">
          <svg viewBox="0 0 120 72" className="block w-full rounded-lg">
            <path fill="var(--soft)" d="M0 0h120v72H0z" />
            <circle cx="92" cy="20" r="9" fill="var(--accent)" />
            <path
              fill="var(--primary)"
              d="M0 52q30-26 62-10t58-8v38H0Z"
              opacity=".55"
            />
            <path fill="var(--primary)" d="M0 62q36-18 70-6t50-6v22H0Z" />
          </svg>
          <p className="mt-2 text-xs font-semibold">{t("card")}</p>
          <span className="mt-1.5 inline-block rounded-full bg-(--accent) px-2 text-[0.7rem] leading-5 font-semibold text-(--on-accent)">
            {t("badge")}
          </span>
        </div>
      </div>
    </div>
  );
}
