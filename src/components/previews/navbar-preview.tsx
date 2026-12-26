"use client";

import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useId, useState } from "react";

const items = ["home", "work", "pricing", "contact"] as const;

export function NavbarPreview() {
  const t = useTranslations("Previews.navbar");
  const id = useId();
  const [current, setCurrent] = useState<(typeof items)[number]>("home");

  return (
    <div className="grid h-full place-items-center bg-[radial-gradient(circle_at_50%_120%,var(--glow),transparent_65%)] px-3 py-5">
      <div className="glass flex items-center rounded-full p-1.5 shadow-(--shadow)">
        <span
          aria-hidden="true"
          className="ms-1.5 me-2 hidden size-7 rounded-full bg-[conic-gradient(from_200deg,#f0d488,var(--color-sand),#14285a,#f0d488)] sm:block"
        />
        {items.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={current === item}
            onClick={() => setCurrent(item)}
            className={`relative rounded-full px-2.5 py-2 text-sm font-medium transition-colors duration-300 min-[24rem]:px-3.5 sm:px-4.5 ${current === item ? "text-background" : "text-muted hover:text-foreground"}`}
          >
            {current === item && (
              <motion.span
                layoutId={`${id}-pill`}
                transition={{ type: "spring", stiffness: 340, damping: 28 }}
                className="absolute inset-0 rounded-full bg-foreground"
              />
            )}
            <span className="relative">{t(item)}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
