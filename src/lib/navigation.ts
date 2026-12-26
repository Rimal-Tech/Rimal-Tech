"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { openHash } from "./hash";
import { transitionTo } from "./page-transition";
import { scrollToSection } from "./scroll";

// Changes page behind the curtain, unless the page is open already. Paths have
// no locale, as in "/#about". On the home page the hash is a section to scroll
// to, and in the gallery it is a design to open.
export function useGo() {
  const pathname = usePathname();
  const router = useRouter();

  return (href: string) => {
    const [path, hash] = href.split("#");
    if (path !== pathname) transitionTo(() => router.push(href));
    else if (hash && path !== "/") openHash(hash);
    else scrollToSection(hash ?? "main");
  };
}
