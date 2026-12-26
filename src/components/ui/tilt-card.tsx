"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import type { PointerEvent, ReactNode } from "react";

const spring = { stiffness: 180, damping: 18, mass: 0.6 };

// Leans towards the pointer. Children can use `translateZ` to float above it.
export function TiltCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateY = useSpring(useTransform(x, [0, 1], [-13, 13]), spring);
  const rotateX = useSpring(useTransform(y, [0, 1], [13, -13]), spring);
  const light = useSpring(0, { stiffness: 120, damping: 24 });
  const glareX = useTransform(x, (value) => value * 100);
  const glareY = useTransform(y, (value) => value * 100);
  const glare = useMotionTemplate`radial-gradient(24rem circle at ${glareX}% ${glareY}%, rgb(240 212 136 / 0.18), transparent 65%)`;

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left) / box.width);
    y.set((event.clientY - box.top) / box.height);
    light.set(1);
  }

  function onPointerLeave() {
    x.set(0.5);
    y.set(0.5);
    light.set(0);
  }

  return (
    <div
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="h-full perspective-distant"
    >
      <motion.div
        style={{ rotateX, rotateY }}
        className={`relative h-full transform-3d ${className}`}
      >
        <motion.div
          aria-hidden="true"
          style={{ background: glare, opacity: light }}
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
        />
        {children}
      </motion.div>
    </div>
  );
}
