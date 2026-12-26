"use client";

import { useAnimate } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoMark } from "@/components/ui/logo";
import {
  finishArriving,
  isArriving,
  registerCurtain,
} from "@/lib/page-transition";
import { scrollToSection } from "@/lib/scroll";

const hiddenBelow = "inset(100% 0% 0% 0%)";
const covering = "inset(0% 0% 0% 0%)";
const hiddenAbove = "inset(0% 0% 100% 0%)";
const transition = { duration: 0.65, ease: [0.76, 0, 0.24, 1] as const };

// Rises over the old page, then lifts off the new one.
export function PageCurtain() {
  const pathname = usePathname();
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const [initial] = useState(() => (isArriving() ? covering : hiddenBelow));

  useEffect(() => {
    registerCurtain(async () => {
      await animate(
        scope.current,
        { clipPath: [hiddenBelow, covering] },
        transition,
      );
    });
    return () => registerCurtain(null);
  }, [animate, scope]);

  useEffect(() => {
    if (!isArriving()) return;
    // The sections have their final place only now that pinning is set up.
    const section = location.hash.slice(1);
    if (section) scrollToSection(section, { immediate: true });
    // Still arriving until the curtain is gone, in case the new page mounts
    // twice and this has to start over.
    const lift = animate(
      scope.current,
      { clipPath: [covering, hiddenAbove] },
      { ...transition, delay: 0.15, onComplete: finishArriving },
    );
    return () => lift.stop();
  }, [animate, pathname, scope]);

  return (
    <div
      ref={scope}
      aria-hidden="true"
      style={{ clipPath: initial }}
      className="pointer-events-none fixed inset-0 z-90 grid place-items-center bg-linear-to-b from-[#f0d488] to-sand [--stem:#14285a]"
    >
      <LogoMark className="h-28 [&_path:last-child]:fill-white" />
    </div>
  );
}
