"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { type Mode, modes } from "@/lib/designs";

const icons = { light: Sun, dark: Moon };

export function ModeSwitch({
  value,
  onChange,
  name,
}: {
  value: Mode;
  onChange: (mode: Mode) => void;
  // Which palette it belongs to, when there are many on the page.
  name?: string;
}) {
  const t = useTranslations("Designs");

  return (
    <div
      role="group"
      aria-label={[t("filters.mode"), name]
        .filter(Boolean)
        .join(t("separator"))}
      className="flex shrink-0 rounded-full border border-line p-0.5"
    >
      {modes.map((mode) => {
        const Icon = icons[mode];
        return (
          <button
            key={mode}
            type="button"
            aria-pressed={mode === value}
            aria-label={t(`modes.${mode}`)}
            title={t(`modes.${mode}`)}
            onClick={() => onChange(mode)}
            className={`grid size-10 place-items-center rounded-full transition-colors duration-300 ${mode === value ? "bg-sand text-ink" : "text-muted hover:text-foreground"}`}
          >
            <Icon className="size-4.5" />
          </button>
        );
      })}
    </div>
  );
}
