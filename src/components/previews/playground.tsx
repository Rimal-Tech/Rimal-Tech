"use client";

import { Check, Copy } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useId, useState } from "react";
import { getLanguage } from "@/i18n/routing";
import { CodeBlock } from "./code-block";

const colors = {
  sand: "#C9A03A",
  sky: "#6B9BF2",
  mint: "#4FC49A",
  coral: "#F0836A",
} as const;

const slide = { type: "spring", stiffness: 380, damping: 32 } as const;

// One card, its settings and its code, always in step with each other.
export function Playground() {
  const t = useTranslations("Playground");
  const locale = useLocale();
  const id = useId();
  const [color, setColor] = useState<keyof typeof colors>("sand");
  const [radius, setRadius] = useState(20);
  const [dir, setDir] = useState<"rtl" | "ltr">(getLanguage(locale).dir);
  const [copied, setCopied] = useState(false);

  const accent = colors[color];
  const inner = Math.round(radius * 0.6);
  const code = `<article dir="${dir}" class="rounded-[${radius}px] border p-5">
  <div class="h-24 rounded-[${inner}px] bg-[${accent}]"></div>
  <h3 class="mt-4 text-lg font-bold">${t("cardTitle")}</h3>
  <p class="mt-1 text-sm opacity-70">${t("cardText")}</p>
  <button class="mt-4 rounded-[${inner}px] bg-[${accent}] px-5 py-2.5 font-semibold text-[#0A1433]">${t("button")}</button>
</article>`;

  async function copy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div
      style={{ "--accent": accent } as React.CSSProperties}
      className="overflow-hidden rounded-[1.75rem] border border-line bg-raised shadow-(--shadow)"
    >
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b xl:gap-x-7 border-line px-5 py-3.5">
        <div role="group" aria-label={t("color")} className="flex gap-1">
          {(Object.keys(colors) as (keyof typeof colors)[]).map((name) => (
            <button
              key={name}
              type="button"
              aria-label={t(`colors.${name}`)}
              aria-pressed={color === name}
              onClick={() => setColor(name)}
              className="relative grid size-11 place-items-center rounded-full"
            >
              {color === name && (
                <motion.span
                  layoutId={`${id}-color`}
                  transition={slide}
                  className="absolute inset-0.5 rounded-full border-2 border-(--accent)"
                />
              )}
              <span
                style={{ background: colors[name] }}
                className="size-5 rounded-full"
              />
            </button>
          ))}
        </div>

        <label className="flex min-w-36 flex-1 items-center gap-3 text-sm text-muted">
          <span className="whitespace-nowrap">{t("corners")}</span>
          <input
            type="range"
            min={0}
            max={36}
            value={radius}
            onChange={(event) => setRadius(Number(event.target.value))}
            className="range w-full"
          />
        </label>

        <div
          role="group"
          aria-label={t("direction")}
          className="flex rounded-full border border-line p-1 text-sm"
        >
          {(["rtl", "ltr"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={dir === option}
              onClick={() => setDir(option)}
              className={`relative min-h-10 rounded-full px-3.5 transition-colors duration-300 ${dir === option ? "text-ink" : "text-muted"}`}
            >
              {dir === option && (
                <motion.span
                  layoutId={`${id}-direction`}
                  transition={slide}
                  className="absolute inset-0 rounded-full bg-(--accent)"
                />
              )}
              <span className="relative">{t(option)}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2">
        <div
          role="group"
          aria-label={t("preview")}
          className="grid place-items-center bg-[radial-gradient(circle_at_50%_20%,color-mix(in_oklab,var(--accent)_20%,transparent),transparent_70%)] p-6 transition-colors"
        >
          <article
            dir={dir}
            style={{ borderRadius: radius }}
            className="w-full max-w-72 border border-line bg-background p-5 text-start"
          >
            <motion.div
              layout="position"
              style={{ borderRadius: radius * 0.6 }}
              className="h-24 bg-(--accent) transition-colors duration-500"
            />
            {/* The keys make the text slide across when the direction flips. */}
            <motion.h3
              layout="position"
              transition={slide}
              className="mt-4 w-fit text-lg font-bold"
            >
              {t("cardTitle")}
            </motion.h3>
            <motion.p
              layout="position"
              transition={{ ...slide, delay: 0.04 }}
              className="mt-1 w-fit text-sm text-muted"
            >
              {t("cardText")}
            </motion.p>
            <motion.button
              type="button"
              layout="position"
              transition={{ ...slide, delay: 0.08 }}
              style={{ borderRadius: radius * 0.6 }}
              className="shine mt-4 bg-(--accent) px-5 py-2.5 font-semibold text-ink"
            >
              {t("button")}
            </motion.button>
          </article>
        </div>

        <div className="relative border-t border-line bg-background/60 p-5 pb-18 md:border-s md:border-t-0">
          <CodeBlock code={code} />
          <button
            type="button"
            onClick={copy}
            className="absolute end-4 bottom-4 flex h-10 items-center gap-2 overflow-hidden rounded-full bg-foreground px-4 text-sm font-semibold text-background"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={String(copied)}
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -18, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-2"
              >
                {copied ? (
                  <Check className="size-4" />
                ) : (
                  <Copy className="size-4" />
                )}
                {t(copied ? "copied" : "copy")}
              </motion.span>
            </AnimatePresence>
          </button>
          <span role="status" className="sr-only">
            {copied && t("copied")}
          </span>
        </div>
      </div>
    </div>
  );
}
