"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { PaletteSample } from "@/components/palettes/palette-sample";
import { PaletteStrip } from "@/components/palettes/palette-strip";
import { palettes } from "@/lib/palettes";

const featured = [
  "coral-reef",
  "night-match",
  "emerald-vault",
  "cotton-candy",
  "desert-dune",
  "neon-grid",
  "mint-tea",
  "wildfire",
  "royal-night",
].map((id, index) => {
  const palette = palettes.find((item) => item.id === id)!;
  return { ...palette, colors: palette[index % 2 ? "dark" : "light"] };
});

// Choosing a palette dresses the small page next to it.
export function PalettesPreview() {
  const t = useTranslations("Palettes");
  const locale = useLocale();
  const [current, setCurrent] = useState(0);

  return (
    <div className="grid h-full items-center gap-4 p-4 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
      <PaletteSample
        colors={featured[current].colors}
        className="h-full min-h-52 lg:min-h-0 rounded-2xl border border-line"
      />
      <div
        role="group"
        aria-label={t("title")}
        className="grid grid-cols-3 gap-2"
      >
        {featured.map(({ id, name, colors }, index) => (
          <button
            key={id}
            type="button"
            aria-pressed={index === current}
            onClick={() => setCurrent(index)}
            onPointerEnter={(event) =>
              event.pointerType === "mouse" && setCurrent(index)
            }
            className={`min-w-0 rounded-2xl border p-2 text-start transition-colors duration-300 ${index === current ? "border-sand bg-sand/10" : "border-line hover:border-sand/60"}`}
          >
            <PaletteStrip colors={colors} className="h-7 rounded-lg lg:h-6" />
            <span className="mt-1.5 block truncate px-0.5 text-sm">
              {name[locale]}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
