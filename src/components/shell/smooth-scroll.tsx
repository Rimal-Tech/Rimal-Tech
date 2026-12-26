"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { queries } from "@/lib/media";
import { anchorOffset, setLenis } from "@/lib/scroll";

// Runs Lenis on GSAP's clock, so scroll-driven animations never lag behind.
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia(queries.reducedMotion).matches) return;

    const lenis = new Lenis({ lerp: 0.11, anchors: { offset: anchorOffset } });
    const tick = (time: number) => lenis.raf(time * 1000);

    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
