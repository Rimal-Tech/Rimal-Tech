"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useIntroDone } from "@/lib/signal";

// Enters after the loading screen has left.
export function IntroItem({
  children,
  delay,
  className,
}: {
  children: ReactNode;
  delay: number;
  className?: string;
}) {
  const introDone = useIntroDone();

  return (
    <motion.div
      data-reveal
      initial={{ opacity: 0, y: 24 }}
      animate={introDone ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
