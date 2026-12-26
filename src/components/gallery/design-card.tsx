"use client";

import { Maximize2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { type Design, worksInPlace } from "@/lib/designs";
import type { DesignSection } from "@/lib/site";
import { CopyCodeButton } from "./copy-code-button";
import { BrowserBar, DesignFrame } from "./design-frame";

export function DesignCard({
  section,
  design,
  onOpen,
}: {
  section: DesignSection;
  design: Design;
  onOpen: () => void;
}) {
  const t = useTranslations("Designs");
  const name = design.name[useLocale()];
  const live = worksInPlace(section);
  const tags = [
    t(`modes.${design.mode}`),
    design.animated && t("animated"),
    t(`languages.${design.language}`),
  ].filter(Boolean);

  return (
    <article className="flex h-full flex-col">
      <div
        className={`group relative overflow-hidden rounded-2xl border border-line shadow-(--shadow) ${live ? "" : "transition-[translate] duration-500 ease-out-expo hover:-translate-y-1.5"}`}
      >
        <BrowserBar name={name} />
        <DesignFrame section={section} id={design.id} name={name} live={live} />
        {!live && (
          <button
            type="button"
            onClick={onOpen}
            aria-label={t("actions.openNamed", { name })}
            className="absolute inset-0 grid place-items-center rounded-2xl -outline-offset-4"
          >
            <span className="flex translate-y-3 items-center gap-2.5 rounded-full bg-[#0a1433] px-5 py-3 text-sm font-semibold text-white opacity-0 shadow-xl transition-[opacity,translate] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <Maximize2 className="size-4" />
              {t("actions.open")}
            </span>
          </button>
        )}
      </div>

      <h2 className="mt-5 text-xl font-semibold">
        <bdi>{t(`styles.${design.style}`)}</bdi>
      </h2>
      <p className="mt-1 mb-4 leading-relaxed text-muted">
        <bdi>{name}</bdi>
        {t("separator")}
        {t(`${section}.${design.id}` as "hero.halden")}
      </p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
        <ul className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <li
              key={String(tag)}
              className="rounded-full border border-line px-3 py-1 text-sm text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
        <div className="flex gap-2">
          {live && (
            <button
              type="button"
              onClick={onOpen}
              title={t("actions.expand")}
              className="grid size-11 shrink-0 place-items-center rounded-full border border-line transition-colors duration-300 hover:border-sand"
            >
              <Maximize2 className="size-4" />
              <span className="sr-only">
                {t("actions.openNamed", { name })}
              </span>
            </button>
          )}
          <CopyCodeButton section={section} id={design.id} />
        </div>
      </div>
    </article>
  );
}
