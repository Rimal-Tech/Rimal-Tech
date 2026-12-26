"use client";

import type { ComponentProps, PointerEvent } from "react";

// Tells every `.glow-card` inside where the pointer is, in its own coordinates.
function trackPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  event.currentTarget
    .querySelectorAll<HTMLElement>(".glow-card")
    .forEach((card) => {
      const box = card.getBoundingClientRect();
      card.style.setProperty("--x", `${event.clientX - box.left}px`);
      card.style.setProperty("--y", `${event.clientY - box.top}px`);
    });
}

export function GlowGroup({ className = "", ...props }: ComponentProps<"ul">) {
  return (
    <ul
      onPointerMove={trackPointer}
      className={`glow-group ${className}`}
      {...props}
    />
  );
}
