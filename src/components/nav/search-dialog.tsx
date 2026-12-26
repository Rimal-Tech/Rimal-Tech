"use client";

import {
  CornerDownLeft,
  Hash,
  Languages,
  type LucideIcon,
  Search,
  SunMoon,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import {
  type KeyboardEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { GitHubIcon } from "@/components/ui/github-icon";
import { scrollToSection, usePageLock } from "@/lib/scroll";
import { sectionIcons } from "@/lib/section-icons";
import {
  gallerySectionTarget,
  gallerySections,
  githubOrgUrl,
  pageSections,
} from "@/lib/site";
import { toggleTheme } from "@/lib/theme";
import { useLanguageSwitch } from "./controls";

type Item = {
  id: string;
  group: "page" | "gallery" | "actions";
  label: string;
  detail?: string;
  icon: LucideIcon | typeof GitHubIcon;
  run: () => void;
};

// Lets "الازرار" find "الأزرار", with or without vowel marks.
function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي");
}

export function SearchDialog({ onClose }: { onClose: () => void }) {
  const t = useTranslations("Search");
  const page = useTranslations("SideNav");
  const gallery = useTranslations("Gallery.sections");
  const { label: language, switchLanguage } = useLanguageSwitch();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  usePageLock(true);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    input.current?.focus();
    return () => before?.focus({ preventScroll: true });
  }, []);

  const items: Item[] = [
    ...pageSections.map((id) => ({
      id,
      group: "page" as const,
      label: page(id),
      icon: Hash,
      run: () => scrollToSection(id),
    })),
    ...gallerySections.map((section) => ({
      id: section === "hero" ? "hero-section" : section,
      group: "gallery" as const,
      label: gallery(`${section}.title`),
      detail: gallery(`${section}.description`),
      icon: sectionIcons[section],
      run: () => scrollToSection(gallerySectionTarget(section)),
    })),
    {
      id: "theme",
      group: "actions",
      label: t("toggleTheme"),
      icon: SunMoon,
      run: toggleTheme,
    },
    {
      id: "language",
      group: "actions",
      label: language,
      icon: Languages,
      run: switchLanguage,
    },
    {
      id: "github",
      group: "actions",
      label: t("github"),
      icon: GitHubIcon,
      run: () => window.open(githubOrgUrl, "_blank", "noopener"),
    },
  ];

  const needle = useMemo(() => normalize(query.trim()), [query]);
  const results = items.filter((item) =>
    normalize(`${item.label} ${item.detail ?? ""}`).includes(needle),
  );

  function choose(item: Item | undefined) {
    if (!item) return;
    item.run();
    onClose();
  }

  function move(step: number) {
    if (!results.length) return;
    const next = (selected + step + results.length) % results.length;
    setSelected(next);
    list.current
      ?.querySelectorAll("[role=option]")
      [next]?.scrollIntoView({ block: "nearest" });
  }

  function onKeyDown(event: KeyboardEvent) {
    const actions: Record<string, () => void> = {
      ArrowDown: () => move(1),
      ArrowUp: () => move(-1),
      Enter: () => choose(results[selected]),
      Escape: onClose,
      // The field is the only stop. The arrows move through the results.
      Tab: () => move(event.shiftKey ? -1 : 1),
    };
    const action = actions[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-80 flex items-start justify-center bg-background/70 p-4 pt-[12vh] backdrop-blur-md"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={t("title")}
        data-lenis-prevent
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={onKeyDown}
        className="w-full max-w-2xl overflow-hidden rounded-3xl border border-line bg-raised shadow-(--shadow)"
      >
        <div className="flex items-center gap-3 border-b border-line px-5">
          <Search className="size-5 shrink-0 text-gold-text" />
          <input
            ref={input}
            role="combobox"
            aria-expanded="true"
            aria-controls="search-results"
            aria-activedescendant={
              results[selected] && `search-${results[selected].id}`
            }
            aria-label={t("placeholder")}
            placeholder={t("placeholder")}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelected(0);
            }}
            className="h-16 w-full bg-transparent text-lg outline-none placeholder:text-muted"
          />
          <button
            type="button"
            tabIndex={-1}
            onClick={onClose}
            aria-label={t("close")}
            className="grid size-9 shrink-0 place-items-center rounded-full transition-colors hover:bg-foreground/10"
          >
            <X className="size-5" />
          </button>
        </div>

        <div
          ref={list}
          id="search-results"
          role="listbox"
          aria-label={t("title")}
          className="max-h-[52vh] overflow-y-auto overscroll-contain p-2.5"
        >
          {results.length === 0 && (
            <p className="px-4 py-10 text-center text-muted">{t("empty")}</p>
          )}
          {(["page", "gallery", "actions"] as const).map((group) => {
            const members = results.filter((item) => item.group === group);
            if (!members.length) return null;
            return (
              <div key={group} role="group" aria-label={t(`groups.${group}`)}>
                <p
                  aria-hidden="true"
                  className="px-4 pt-4 pb-2 text-sm text-muted"
                >
                  {t(`groups.${group}`)}
                </p>
                {members.map((item) => {
                  const index = results.indexOf(item);
                  const isSelected = index === selected;
                  return (
                    <div
                      key={item.id}
                      id={`search-${item.id}`}
                      role="option"
                      aria-selected={isSelected}
                      onPointerMove={() => setSelected(index)}
                      onClick={() => choose(item)}
                      className="relative flex cursor-pointer items-center gap-3.5 rounded-xl px-4 py-3"
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="search-highlight"
                          transition={{
                            type: "spring",
                            stiffness: 500,
                            damping: 38,
                          }}
                          className="absolute inset-0 rounded-xl bg-foreground/8"
                        />
                      )}
                      <item.icon
                        className={`relative size-5 shrink-0 ${isSelected ? "text-gold-text" : "text-muted"}`}
                      />
                      <span className="relative font-medium">{item.label}</span>
                      {item.detail && (
                        <span className="relative truncate text-sm text-muted">
                          {item.detail}
                        </span>
                      )}
                      {isSelected && (
                        <CornerDownLeft className="relative ms-auto size-4 shrink-0 text-muted" />
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        <div className="hidden gap-6 border-t border-line px-5 py-3 text-sm text-muted sm:flex">
          <span className="flex items-center gap-2">
            <kbd className="rounded border border-line px-1.5 font-sans">
              ↑↓
            </kbd>
            {t("move")}
          </span>
          <span className="flex items-center gap-2">
            <kbd className="rounded border border-line px-1.5 font-sans">
              Enter
            </kbd>
            {t("select")}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
