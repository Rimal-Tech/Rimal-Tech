"use client";

import { ChevronDown, Search } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/logo";
import { SiteLink } from "@/components/ui/site-link";
import { usePathname } from "@/i18n/navigation";
import { useActiveSection } from "@/lib/scroll";
import { galleryHref, navLinks, pageSections } from "@/lib/site";
import { LanguageSwitcher, ThemeToggle } from "./controls";
import { MegaMenu } from "./mega-menu";
import { MobileMenu } from "./mobile-menu";
import { SearchDialog } from "./search-dialog";

const slide = { type: "spring", stiffness: 380, damping: 32 } as const;

export function Navbar() {
  const t = useTranslations("Navigation");
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const sectionInView = useActiveSection(pageSections);
  const activeSection =
    pathname === "/"
      ? sectionInView
      : pathname === galleryHref("palettes")
        ? "palettes"
        : "gallery";
  const [scrolled, setScrolled] = useState(false);
  const [layer, setLayer] = useState<"mega" | "search" | "menu" | null>(null);
  const closing = useRef<ReturnType<typeof setTimeout>>(undefined);

  const close = useCallback(() => setLayer(null), []);

  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 40));

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      // `code` is the physical key, so this also works on an Arabic layout.
      if ((event.ctrlKey || event.metaKey) && event.code === "KeyK") {
        event.preventDefault();
        setLayer((current) => (current === "search" ? null : "search"));
      }
      if (event.key === "Escape") {
        setLayer((current) => (current === "mega" ? null : current));
      }
    }
    addEventListener("keydown", onKeyDown);
    return () => removeEventListener("keydown", onKeyDown);
  }, []);

  function openMega() {
    clearTimeout(closing.current);
    setLayer("mega");
  }

  // A short grace period lets the pointer cross the gap to the panel.
  function closeMegaSoon() {
    clearTimeout(closing.current);
    closing.current = setTimeout(
      () => setLayer((current) => (current === "mega" ? null : current)),
      180,
    );
  }

  return (
    <>
      <a
        href="#main"
        className="fixed start-4 top-4 z-70 -translate-y-24 rounded-full bg-sand px-5 py-2.5 font-medium text-ink focus:translate-y-0"
      >
        {t("skipToContent")}
      </a>

      <motion.header
        layoutRoot
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:pt-4"
      >
        <div
          className={`relative mx-auto transition-[max-width] duration-700 ease-out-expo ${scrolled ? "max-w-[64rem]" : "max-w-[80rem]"}`}
        >
          <div
            className={`flex items-center rounded-full border ps-5 pe-2.5 backdrop-blur-xl backdrop-saturate-150 transition-[height,background-color,box-shadow,border-color] duration-700 ease-out-expo ${
              scrolled
                ? "h-14 border-line bg-background/90 shadow-(--shadow)"
                : "h-17 border-line/60 bg-glass"
            }`}
          >
            <SiteLink
              href="/#top"
              aria-label="Rimal Tech"
              className="flex rounded-full"
            >
              <Logo />
            </SiteLink>

            <nav aria-label={t("label")} className="mx-auto hidden lg:block">
              <ul className="flex">
                {navLinks.map(({ key, href, section }) => {
                  const active = activeSection === section;
                  const item =
                    "relative flex h-11 items-center gap-1 px-3 xl:px-4 text-[0.95rem] transition-colors duration-300 hover:text-foreground " +
                    (active ? "text-foreground" : "text-muted");
                  const indicator = active && (
                    <motion.span
                      layoutId="nav-indicator"
                      transition={slide}
                      className="absolute inset-x-3 bottom-1 xl:inset-x-4 h-0.5 rounded-full bg-sand shadow-[0_0_12px_1px_var(--color-sand)]"
                    />
                  );

                  if (key !== "gallery") {
                    return (
                      <li key={key}>
                        <SiteLink
                          href={href}
                          aria-current={active ? "true" : undefined}
                          className={item}
                        >
                          {t(key)}
                          {indicator}
                        </SiteLink>
                      </li>
                    );
                  }

                  return (
                    <li
                      key={key}
                      onPointerEnter={(event) =>
                        event.pointerType === "mouse" && openMega()
                      }
                      onPointerLeave={(event) =>
                        event.pointerType === "mouse" && closeMegaSoon()
                      }
                    >
                      <button
                        type="button"
                        aria-expanded={layer === "mega"}
                        // The mouse already opens the panel on hover, so a
                        // click only toggles it for keyboard and touch.
                        onClick={(event) =>
                          event.detail && matchMedia("(hover: hover)").matches
                            ? openMega()
                            : setLayer(layer === "mega" ? null : "mega")
                        }
                        className={item}
                      >
                        {t(key)}
                        <ChevronDown
                          className={`size-4 transition-transform duration-300 ${layer === "mega" ? "rotate-180" : ""}`}
                        />
                        {indicator}
                      </button>
                      <AnimatePresence>
                        {layer === "mega" && <MegaMenu onNavigate={close} />}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="ms-auto flex items-center lg:ms-0">
              <button
                type="button"
                onClick={() => setLayer("search")}
                aria-label={t("search")}
                aria-keyshortcuts="Control+K"
                className="flex h-11 min-w-11 items-center justify-center gap-2.5 rounded-full px-3 text-sm text-muted transition-colors duration-300 hover:bg-foreground/10 hover:text-foreground lg:me-1 lg:border lg:border-line"
              >
                <Search className="size-[1.15rem]" />
                <kbd dir="ltr" className="hidden font-sans text-xs lg:block">
                  Ctrl K
                </kbd>
              </button>
              <div className="hidden lg:block">
                <LanguageSwitcher />
              </div>
              <ThemeToggle />
              <button
                type="button"
                aria-expanded={layer === "menu"}
                aria-controls="mobile-menu"
                aria-label={t(layer === "menu" ? "closeMenu" : "openMenu")}
                onClick={() => setLayer(layer === "menu" ? null : "menu")}
                className="relative size-11 rounded-full lg:hidden *:absolute *:inset-x-3 *:h-0.5 *:rounded-full *:bg-foreground *:transition-[top,rotate] *:duration-500 *:ease-out-expo"
              >
                <span
                  className={
                    layer === "menu" ? "top-[1.3rem] rotate-45" : "top-[1.1rem]"
                  }
                />
                <span
                  className={
                    layer === "menu"
                      ? "top-[1.3rem] -rotate-45"
                      : "top-[1.6rem]"
                  }
                />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {layer === "menu" && <MobileMenu key="menu" onClose={close} />}
        {layer === "search" && <SearchDialog key="search" onClose={close} />}
      </AnimatePresence>
    </>
  );
}
