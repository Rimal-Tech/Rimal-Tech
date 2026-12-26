"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef } from "react";
import { queries } from "@/lib/media";

export function CountUp({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });

  useEffect(() => {
    if (!inView || matchMedia(queries.reducedMotion).matches) return;
    const controls = animate(0, value, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (current) => {
        if (ref.current)
          ref.current.textContent = `${Math.round(current)}${suffix}`;
      },
    });
    return () => controls.complete();
  }, [inView, suffix, value]);

  // The real number is in the page from the start, for search and no scripts.
  return (
    <span ref={ref} dir="ltr" className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}
