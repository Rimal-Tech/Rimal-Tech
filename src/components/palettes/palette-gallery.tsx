"use client";

import { AnimatePresence } from "motion/react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import {
  type Choice,
  Filter,
  FilterBar,
  NoResults,
} from "@/components/gallery/filter";
import type { Mode } from "@/lib/designs";
import { closeHash, openHash, useHash } from "@/lib/hash";
import {
  type Hue,
  hueNames,
  hues,
  type Mood,
  moods,
  palettes,
} from "@/lib/palettes";
import { ModeSwitch } from "./mode-switch";
import { PaletteCard } from "./palette-card";
import { PaletteStudio } from "./palette-studio";

export function PaletteGallery() {
  const t = useTranslations("Palettes");
  const [mood, setMood] = useState<Choice<Mood>>("all");
  const [hue, setHue] = useState<Choice<Hue>>("all");
  const [mode, setMode] = useState<Mode>("light");
  const hash = useHash();
  const tried = palettes.find((palette) => palette.id === hash);
  const shown = palettes.filter(
    (palette) =>
      (mood === "all" || palette.mood === mood) &&
      (hue === "all" || palette.hue === hue),
  );

  return (
    <>
      <FilterBar count={t("count", { count: shown.length })}>
        <Filter
          label={t("filters.mood")}
          value={mood}
          onChange={setMood}
          options={[
            { value: "all", label: t("filters.allMoods") },
            ...moods.map((name) => ({
              value: name,
              label: t(`moods.${name}`),
            })),
          ]}
        />
        <Filter
          label={t("filters.hue")}
          value={hue}
          onChange={setHue}
          className="xl:order-last xl:w-full"
          options={[
            { value: "all", label: t("filters.allHues") },
            ...hueNames.map((name) => ({
              value: name,
              label: t(`hues.${name}`),
              dot: hues[name],
            })),
          ]}
        />
        <div className="flex items-center gap-3 px-1.5 text-sm text-muted xl:px-0">
          <ModeSwitch value={mode} onChange={setMode} />
          {t("allModes")}
        </div>
      </FilterBar>

      {shown.length === 0 && (
        <NoResults
          text={t("empty")}
          action={t("filters.reset")}
          onReset={() => {
            setMood("all");
            setHue("all");
          }}
        />
      )}

      <ul className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((palette) => (
          <li
            key={`${palette.id}-${mode}`}
            className="min-w-0 animate-[fade-in_0.5s_both]"
          >
            <PaletteCard
              palette={palette}
              initialMode={mode}
              onTry={() => openHash(palette.id)}
            />
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {tried && (
          <PaletteStudio
            key="studio"
            palette={tried}
            initialMode={mode}
            onChange={openHash}
            onClose={closeHash}
          />
        )}
      </AnimatePresence>
    </>
  );
}
