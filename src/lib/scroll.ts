import type Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Room for the fixed navbar above an anchored section.
export const anchorOffset = -72;

let lenis: Lenis | null = null;
// How many full-screen layers are open. One can open while another closes.
let locks = 0;
let waiting: string | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function isPageLocked() {
  return locks > 0;
}

// Pages left a moment ago stay in the document, hidden.
function findSection(id: string) {
  return [...document.querySelectorAll<HTMLElement>(`[id="${id}"]`)].find(
    (element) => element.checkVisibility(),
  );
}

// Chosen from a full-screen layer, the section waits until that layer is gone.
export function scrollToSection(id: string, { immediate = false } = {}) {
  if (locks) {
    waiting = id;
    return;
  }
  const target = findSection(id);
  if (!target) return;
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(target, { offset: anchorOffset, force: true, immediate });
  } else target.scrollIntoView();
}

// While a full-screen layer is open, the page behind it can't scroll or focus.
export function usePageLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    locks++;
    const behind = document.querySelectorAll<HTMLElement>("main, footer");
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    behind.forEach((element) => (element.inert = true));
    return () => {
      locks--;
      if (locks) return;
      lenis?.start();
      document.documentElement.style.overflow = "";
      behind.forEach((element) => (element.inert = false));
      if (waiting) scrollToSection(waiting);
      waiting = null;
    };
  }, [active]);
}

export function useActiveSection(ids: readonly string[]) {
  const pathname = usePathname();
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
      const section = findSection(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [ids, pathname]);

  return active;
}
