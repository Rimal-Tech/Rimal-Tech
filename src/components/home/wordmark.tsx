"use client";

import { motion, type Variants } from "motion/react";
import { goldPath, logoViewBox, stemPath } from "@/components/ui/logo-paths";

const letter: Variants = {
  hidden: { y: "105%" },
  shown: { y: 0, transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] } },
};

// The organization's name across the page, with the logo as its first letter.
export function Wordmark() {
  return (
    <div dir="ltr" aria-hidden="true" className="@container mt-20">
      <motion.div
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.4 }}
        transition={{ staggerChildren: 0.06 }}
        className="flex items-end justify-center overflow-hidden pt-[2cqw] text-[20.6cqw] leading-[0.98] font-semibold tracking-[-0.05em] select-none"
      >
        <motion.svg
          variants={letter}
          viewBox={logoViewBox}
          className="mb-[0.13em] h-[0.77em] shrink-0 overflow-visible"
        >
          <path fill="var(--stem)" d={stemPath} />
          <motion.path
            fill="#C9A03A"
            d={goldPath}
            animate={{ rotate: [0, -2.5, 0, 2, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformBox: "fill-box", originX: 0, originY: 0.3 }}
          />
        </motion.svg>
        {[..."imal Tech"].map((character, index) => (
          <motion.span
            key={index}
            variants={letter}
            whileHover={{
              y: "-6%",
              transition: { type: "spring", stiffness: 300, damping: 12 },
            }}
            className="block bg-linear-to-b from-foreground from-30% to-foreground/25 bg-clip-text pb-[0.12em] -mb-[0.12em] text-transparent"
          >
            {character === " " ? "\u00A0" : character}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}
