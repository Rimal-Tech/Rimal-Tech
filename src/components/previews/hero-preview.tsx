"use client";

import { motion, useInView } from "motion/react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";

const layouts = {
  centered: {
    frame: "flex-col items-center justify-center text-center",
    copy: "items-center",
    title: "text-2xl md:text-3xl",
    art: "h-14 w-14 -order-1 rounded-full",
  },
  split: {
    frame: "flex-row items-center justify-between text-start",
    copy: "items-start",
    title: "text-xl md:text-2xl",
    art: "h-36 w-24 sm:h-44 sm:w-36 rounded-3xl",
  },
  bold: {
    frame: "flex-col items-start justify-end text-start",
    copy: "items-start",
    title: "text-3xl md:text-[2.6rem]",
    art: "h-20 w-full -order-1 rounded-3xl",
  },
} as const;

type Layout = keyof typeof layouts;
const names = Object.keys(layouts) as Layout[];
const slide = { type: "spring", stiffness: 170, damping: 24 } as const;

export function HeroPreview() {
  const t = useTranslations("Previews.hero");
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root);
  const [current, setCurrent] = useState<Layout>("centered");
  const [chosen, setChosen] = useState(false);
  const layout = layouts[current];

  // Shows itself off until someone takes over.
  useEffect(() => {
    if (chosen || !inView) return;
    const timer = setInterval(
      () =>
        setCurrent((name) => names[(names.indexOf(name) + 1) % names.length]),
      3200,
    );
    return () => clearInterval(timer);
  }, [chosen, inView]);

  return (
    <div ref={root} className="flex h-full flex-col gap-4 p-5 md:p-7">
      <motion.div
        layout
        transition={slide}
        className={`relative flex min-h-72 flex-1 gap-5 overflow-hidden rounded-2xl border border-line bg-[radial-gradient(circle_at_50%_-10%,var(--glow),transparent_65%)] p-6 md:p-8 ${layout.frame}`}
      >
        <motion.span
          layout
          transition={slide}
          className={`shrink-0 bg-[radial-gradient(circle_at_30%_25%,#fff1c9,var(--color-sand)_45%,#14285a)] shadow-[0_20px_60px_-15px_rgb(201_160_58/0.6)] ${layout.art}`}
        />
        <div className={`flex min-w-0 flex-col ${layout.copy}`}>
          <motion.p
            layout="position"
            transition={slide}
            className={`leading-snug font-bold ${layout.title}`}
          >
            {t("title")}
          </motion.p>
          <motion.p
            layout="position"
            transition={slide}
            className="mt-2 text-muted"
          >
            {t("text")}
          </motion.p>
          <motion.span
            layout="position"
            transition={slide}
            className="mt-5 rounded-full bg-foreground px-5 py-2 text-sm font-semibold text-background"
          >
            {t("button")}
          </motion.span>
        </div>
      </motion.div>

      <div
        role="group"
        aria-label={t("layout")}
        className="mx-auto flex rounded-full border border-line p-1 text-sm"
      >
        {names.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={current === name}
            onClick={() => {
              setChosen(true);
              setCurrent(name);
            }}
            className={`relative rounded-full px-4 py-1.5 transition-colors duration-300 ${current === name ? "text-ink" : "text-muted hover:text-foreground"}`}
          >
            {current === name && (
              <motion.span
                layoutId={`${id}-layout`}
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-full bg-sand"
              />
            )}
            <span className="relative">{t(name)}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
