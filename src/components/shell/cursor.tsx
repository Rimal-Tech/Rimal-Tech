"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { queries, useMedia } from "@/lib/media";

type Mode = "idle" | "active" | "hidden";

// Text fields and framed pages show the cursor of the system.
const system = "input:not([type=range], [type=checkbox]), textarea, iframe";
const interactive = "a, button, label, summary, [type=range], [role=option]";

export function Cursor() {
  const enabled = useMedia(queries.finePointer);
  const [mode, setMode] = useState<Mode>("hidden");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;

    function onMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      // Hide the system cursor only once the drawn one has somewhere to be.
      document.documentElement.classList.add("custom-cursor");
      x.set(event.clientX);
      y.set(event.clientY);
      const target = event.target as Element;
      if (!target.closest || target.closest(system)) setMode("hidden");
      else setMode(target.closest(interactive) ? "active" : "idle");
    }
    const onLeave = () => setMode("hidden");

    addEventListener("pointermove", onMove, { passive: true });
    // Moves stop at the edge of a frame, but entering it still counts.
    addEventListener("pointerover", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerover", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("custom-cursor");
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none">
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="fixed top-0 left-0 z-110"
      >
        <motion.div
          animate={mode}
          variants={{
            idle: { scale: 0.5, opacity: 1 },
            active: { scale: 1, opacity: 1 },
            hidden: { scale: 0, opacity: 0 },
          }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
          className={`-mt-8 -ml-8 size-16 rounded-full border-[1.5px] border-sand transition-colors duration-300 ${mode === "active" ? "bg-sand/15" : ""}`}
        />
      </motion.div>
      <motion.div style={{ x, y }} className="fixed top-0 left-0 z-110">
        <motion.div
          animate={{ scale: mode === "idle" ? 1 : mode === "active" ? 0.6 : 0 }}
          className="-mt-1 -ml-1 size-2 rounded-full bg-[#f0d488] light:bg-navy"
        />
      </motion.div>
    </div>
  );
}
