"use client";

import { AnimatePresence } from "motion/react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import {
  designs,
  isBar,
  type Mode,
  modes,
  type StyleFamily,
  styleFamilies,
} from "@/lib/designs";
import { closeHash, openHash, useHash } from "@/lib/hash";
import type { DesignSection } from "@/lib/site";
import { DesignCard } from "./design-card";
import { DesignViewer } from "./design-viewer";
import { type Choice, Filter, FilterBar, NoResults } from "./filter";

// How the designs of a section stand next to each other.
function grid(section: DesignSection) {
  if (isBar(section)) return "gap-y-16 lg:gap-y-20";
  if (section === "hero" || section === "animations") {
    return "gap-y-14 md:grid-cols-2";
  }
  return "gap-y-14 md:grid-cols-2 xl:grid-cols-3";
}

export function DesignGallery({ section }: { section: DesignSection }) {
  const t = useTranslations("Designs");
  const [family, setFamily] = useState<Choice<StyleFamily>>("all");
  const [mode, setMode] = useState<Choice<Mode>>("all");
  const hash = useHash();

  const all = designs[section];
  const open = all.some((design) => design.id === hash);
  const shown = all.filter(
    (design) =>
      (family === "all" || design.family === family) &&
      (mode === "all" || design.mode === mode),
  );
  const families = styleFamilies.filter((name) =>
    all.some((design) => design.family === name),
  );

  function reset() {
    setFamily("all");
    setMode("all");
  }

  return (
    <>
      <FilterBar count={t("count", { count: shown.length })}>
        <Filter
          label={t("filters.style")}
          value={family}
          onChange={setFamily}
          options={[
            { value: "all", label: t("filters.all") },
            ...families.map((name) => ({
              value: name,
              label: t(`families.${name}`),
            })),
          ]}
        />
        <Filter
          label={t("filters.mode")}
          value={mode}
          onChange={setMode}
          options={[
            { value: "all", label: t("filters.anyMode") },
            ...modes.map((name) => ({
              value: name,
              label: t(`modes.${name}`),
            })),
          ]}
        />
      </FilterBar>

      {shown.length === 0 && (
        <NoResults
          text={t("empty")}
          action={t("filters.reset")}
          onReset={reset}
        />
      )}

      {/* Filtered-out designs stay in place: taking a frame out of the page and
          back would load it again. */}
      <ul className={`mt-10 grid gap-x-6 ${grid(section)}`}>
        {all.map((design) => (
          <li
            key={design.id}
            hidden={!shown.includes(design)}
            className="min-w-0 animate-[fade-in_0.6s_both]"
          >
            <DesignCard
              section={section}
              design={design}
              onOpen={() => openHash(design.id)}
            />
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {open && (
          <DesignViewer
            key="viewer"
            section={section}
            designs={shown.some(({ id }) => id === hash) ? shown : all}
            id={hash}
            onChange={openHash}
            onClose={closeHash}
          />
        )}
      </AnimatePresence>
    </>
  );
}
