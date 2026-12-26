"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useLocale } from "next-intl";
import { type RefObject, useEffect, useState } from "react";
import { DesignFrame } from "@/components/gallery/design-frame";
import { type Design, designs } from "@/lib/designs";
import type { DesignSection } from "@/lib/site";

// The first designs of a section take turns while `root` is in view, until
// someone chooses one.
export function useRotation(
  section: DesignSection,
  root: RefObject<Element | null>,
) {
  const featured: Design[] = designs[section].slice(0, 5);
  const count = featured.length;
  const inView = useInView(root);
  const [current, setCurrent] = useState(0);
  const [chosen, setChosen] = useState(false);

  useEffect(() => {
    if (chosen || !inView) return;
    const timer = setInterval(
      () => setCurrent((index) => (index + 1) % count),
      5000,
    );
    return () => clearInterval(timer);
  }, [chosen, inView, count]);

  function choose(index: number) {
    setChosen(true);
    setCurrent(index);
  }

  return { featured, current, choose };
}

// Each design is uncovered from the top, over the one before it.
export function RotatingDesign({
  section,
  design,
  className,
}: {
  section: DesignSection;
  design: Design;
  className?: string;
}) {
  const locale = useLocale();

  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={design.id}
        initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
        exit={{ opacity: 0.99 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-0"
      >
        <DesignFrame
          section={section}
          id={design.id}
          name={design.name[locale]}
          className={className}
        />
      </motion.div>
    </AnimatePresence>
  );
}
