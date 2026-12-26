"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useRef } from "react";
import { BrowserBar } from "@/components/gallery/design-frame";
import { thumbnail } from "@/lib/designs";
import { RotatingDesign, useRotation } from "./rotating-design";

export function HeroPreview() {
  const t = useTranslations("Previews.designs");
  const locale = useLocale();
  const root = useRef<HTMLDivElement>(null);
  const { featured, current, choose } = useRotation("hero", root);

  return (
    <div
      ref={root}
      className="flex h-full flex-col justify-center gap-4 p-5 md:p-7"
    >
      <div className="overflow-hidden rounded-2xl border border-line">
        <BrowserBar name={featured[current].name[locale]} />
        <div className="relative aspect-[16/10]">
          <RotatingDesign section="hero" design={featured[current]} />
        </div>
      </div>

      <div
        role="group"
        aria-label={t("choose")}
        className="grid grid-cols-5 gap-2.5"
      >
        {featured.map(({ id, name }, index) => (
          <button
            key={id}
            type="button"
            aria-pressed={index === current}
            aria-label={name[locale]}
            onClick={() => choose(index)}
            className={`relative rounded-xl border-2 after:absolute after:-inset-x-1 after:-inset-y-2.5 transition-[border-color,opacity] duration-300 ${index === current ? "border-sand" : "border-transparent opacity-55 hover:opacity-100"}`}
          >
            <Image
              {...thumbnail("hero", id)}
              alt=""
              unoptimized
              className="h-auto w-full rounded-[0.6rem]"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
