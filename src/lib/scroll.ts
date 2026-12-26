import type Lenis from "lenis";
import { useEffect, useState } from "react";

// Room for the fixed navbar above an anchored section.
export const anchorOffset = -72;

let lenis: Lenis | null = null;
let locked = false;
let waiting: string | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

// Chosen from a full-screen layer, the section waits until that layer is gone.
export function scrollToSection(id: string) {
  if (locked) {
    waiting = id;
    return;
  }
  const target = document.getElementById(id);
  if (!target) return;
  if (lenis) lenis.scrollTo(target, { offset: anchorOffset, force: true });
  else target.scrollIntoView();
}

// While a full-screen layer is open, the page behind it can't scroll or focus.
export function usePageLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    locked = true;
    const behind = document.querySelectorAll<HTMLElement>("main, footer");
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    behind.forEach((element) => (element.inert = true));
    return () => {
      locked = false;
      lenis?.start();
      document.documentElement.style.overflow = "";
      behind.forEach((element) => (element.inert = false));
      if (waiting) scrollToSection(waiting);
      waiting = null;
    };
  }, [active]);
}

export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActive(current.target.id);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    ids.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
