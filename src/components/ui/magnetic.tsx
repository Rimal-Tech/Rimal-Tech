"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

const spring = { stiffness: 220, damping: 16, mass: 0.4 };

// Pulls its content towards the pointer.
export function Magnetic({ children }: { children: ReactNode }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, spring);
  const springY = useSpring(y, spring);

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * 0.35);
    y.set((event.clientY - box.top - box.height / 2) * 0.45);
  }

  function onPointerLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    // The padding widens the area that attracts the pointer.
    <div
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="-m-4 p-4"
    >
      <motion.div style={{ x: springX, y: springY }}>{children}</motion.div>
    </div>
  );
}
