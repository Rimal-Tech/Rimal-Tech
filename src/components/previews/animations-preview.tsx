"use client";

import { useAnimationFrame, useInView } from "motion/react";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import { queries } from "@/lib/media";

const count = 27;

// A dune made of bars. It rolls on its own and gathers under the pointer.
export function AnimationsPreview() {
  const t = useTranslations("Previews.animations");
  const root = useRef<HTMLDivElement>(null);
  const pointer = useRef<number | null>(null);
  const heights = useRef<number[]>(Array(count).fill(0.2));
  const inView = useInView(root);

  useAnimationFrame((time, delta) => {
    if (!inView || !root.current) return;
    const still = matchMedia(queries.reducedMotion).matches;
    const ease = 1 - Math.exp(-Math.min(delta, 50) / 110);

    Array.from(root.current.children).forEach((bar, index) => {
      const at = (index + 0.5) / count;
      const rolling =
        0.34 +
        0.22 * Math.sin(at * 7 - (still ? 0 : time / 900)) +
        0.12 * Math.sin(at * 15 + (still ? 0 : time / 1300));
      const goal =
        pointer.current === null
          ? rolling
          : 0.14 + 0.86 * Math.exp(-(((at - pointer.current) * 6.5) ** 2));
      heights.current[index] += (goal - heights.current[index]) * ease;
      (bar as HTMLElement).style.scale =
        `1 ${heights.current[index].toFixed(3)}`;
    });
  });

  return (
    <div
      ref={root}
      role="img"
      aria-label={t("label")}
      dir="ltr"
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        pointer.current = (event.clientX - box.left) / box.width;
      }}
      onPointerLeave={() => {
        pointer.current = null;
      }}
      className="flex h-full items-end gap-1 px-6 pt-8 md:gap-1.5"
    >
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className="h-full flex-1 origin-bottom rounded-t-md bg-linear-to-t from-sand/10 via-sand to-[#f7dc94]"
        />
      ))}
    </div>
  );
}
