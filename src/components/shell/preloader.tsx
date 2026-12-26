"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { usePathname } from "@/i18n/navigation";
import { goldPath, logoViewBox, stemPath } from "@/components/ui/logo-paths";
import { introDone, sceneReady, useIntroDone } from "@/lib/signal";

const minimumTime = 1500;
const maximumTime = 4000;

const wait = (time: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, time));

const sceneIsReady = () =>
  new Promise<void>((resolve) => {
    if (sceneReady.get()) return resolve();
    const unsubscribe = sceneReady.subscribe(() => {
      unsubscribe();
      resolve();
    });
  });

export function Preloader() {
  const isHome = usePathname() === "/";
  const done = useIntroDone();

  useEffect(() => {
    if (introDone.get()) return;
    // The other pages have no scene worth waiting for.
    if (!isHome) return introDone.fire();
    const ready = Promise.all([
      wait(minimumTime),
      document.fonts.ready,
      sceneIsReady(),
    ]);
    Promise.race([ready, wait(maximumTime)]).then(introDone.fire);
  }, [isHome]);

  return (
    <AnimatePresence>
      {isHome && !done && (
        <motion.div
          key="preloader"
          aria-hidden="true"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.7, 0, 0.3, 1] }}
          className="preloader fixed inset-0 z-100 grid place-items-center bg-background"
        >
          <motion.div
            exit={{ scale: 1.5, opacity: 0, filter: "blur(14px)" }}
            transition={{ duration: 0.7, ease: [0.7, 0, 0.3, 1] }}
            className="flex flex-col items-center gap-9"
          >
            <svg viewBox={logoViewBox} className="h-28 overflow-visible">
              {[
                { d: stemPath, color: "var(--stem)" },
                { d: goldPath, color: "#C9A03A" },
              ].map(({ d, color }, index) => (
                <g key={d}>
                  <path
                    d={d}
                    fill="none"
                    stroke={color}
                    strokeWidth="7"
                    pathLength="1"
                    strokeDasharray="1"
                    className="animate-[draw_1.1s_cubic-bezier(0.6,0,0.3,1)_both]"
                  />
                  <path
                    d={d}
                    fill={color}
                    style={{ animationDelay: `${0.75 + index * 0.15}s` }}
                    className="animate-[fade-in_0.6s_both]"
                  />
                </g>
              ))}
            </svg>
            <div className="h-px w-40 overflow-hidden bg-line">
              <div className="h-full origin-[left_center] animate-[load-bar_1.6s_cubic-bezier(0.6,0,0.2,1)_both] bg-sand rtl:origin-[right_center]" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
