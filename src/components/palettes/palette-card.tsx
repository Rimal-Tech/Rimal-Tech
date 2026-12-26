"use client";

import { Check, TriangleAlert, WandSparkles } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { CopyButton, useCopy } from "@/components/ui/copy-button";
import type { Mode } from "@/lib/designs";
import {
  contrast,
  formats,
  type Palette,
  readableOn,
  type Role,
  roles,
} from "@/lib/palettes";
import { ModeSwitch } from "./mode-switch";
import { PaletteSample } from "./palette-sample";

function Swatch({ role, hex }: { role: Role; hex: string }) {
  const t = useTranslations("Palettes");
  const actions = useTranslations("Designs.actions");
  const { state, copy } = useCopy();
  const code = hex.toUpperCase();
  const Icon = state === "failed" ? TriangleAlert : Check;

  return (
    <li className="min-w-0">
      <button
        type="button"
        onClick={() => copy(code)}
        aria-label={t("copyColor", { role: t(`roles.${role}`), code })}
        title={t("copyColor", { role: t(`roles.${role}`), code })}
        style={{ background: hex, color: readableOn(hex) }}
        className="grid h-16 w-full place-items-center rounded-xl border border-line font-mono text-xs transition-[background-color,scale] duration-300 hover:scale-105 active:scale-95"
      >
        {state === "copy" ? (
          <span dir="ltr">{code.slice(1)}</span>
        ) : (
          <Icon className="size-5" />
        )}
      </button>
      <span
        aria-hidden="true"
        className="mt-1.5 block truncate text-center text-xs text-muted"
      >
        {t(`roles.${role}`)}
      </span>
      <span role="status" className="sr-only">
        {state !== "copy" && `${actions(state)} ${code}`}
      </span>
    </li>
  );
}

export function PaletteCard({
  palette,
  initialMode,
  onTry,
}: {
  palette: Palette;
  initialMode: Mode;
  onTry: () => void;
}) {
  const t = useTranslations("Palettes");
  const [mode, setMode] = useState<Mode>(initialMode);
  const colors = palette[mode];
  const name = palette.name[useLocale()];

  return (
    <article className="glass flex h-full flex-col rounded-[1.75rem] p-3">
      <PaletteSample
        colors={colors}
        className="min-h-60 rounded-[1.15rem] border border-line"
      />
      <div className="mt-4 flex items-center justify-between gap-3 px-1.5">
        <div className="min-w-0">
          <h2 className="truncate text-lg font-semibold">{name}</h2>
          <p className="truncate text-sm text-muted">
            {t("about", {
              mood: t(`moods.${palette.mood}`),
              ratio: contrast(colors.text, colors.background).toFixed(1),
            })}
          </p>
        </div>
        <ModeSwitch value={mode} onChange={setMode} name={name} />
      </div>
      <ul className="mt-4 grid grid-cols-5 gap-1">
        {roles.map((role) => (
          <Swatch key={role} role={role} hex={colors[role]} />
        ))}
      </ul>
      <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
        <button
          type="button"
          onClick={onTry}
          className="col-span-2 flex h-11 items-center justify-center gap-2 rounded-full bg-foreground px-4 text-sm font-semibold whitespace-nowrap text-background"
        >
          <WandSparkles className="size-4" />
          {t("try")}
          <span className="sr-only">{name}</span>
        </button>
        <CopyButton
          look="outline"
          text={() => formats.css(palette)}
          label="CSS"
        />
        <CopyButton
          look="outline"
          text={() => formats.tailwind(palette)}
          label="Tailwind"
        />
      </div>
    </article>
  );
}
