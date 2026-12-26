"use client";

import {
  ArrowDown,
  ArrowUp,
  CornerDownLeft,
  Languages,
  type LucideIcon,
  Search,
  SearchX,
  SunMoon,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import {
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { PaletteSample } from "@/components/palettes/palette-sample";
import { PaletteStrip } from "@/components/palettes/palette-strip";
import { SectionThumbnail } from "@/components/previews/section-thumbnail";
import { GitHubIcon } from "@/components/ui/github-icon";
import {
  type Design,
  designHref,
  designs,
  sectionSize,
  thumbnail,
} from "@/lib/designs";
import { useGo } from "@/lib/navigation";
import { palettes } from "@/lib/palettes";
import { usePageLock } from "@/lib/scroll";
import { pageIcons, sectionIcons } from "@/lib/section-icons";
import {
  designSections,
  galleryHref,
  gallerySections,
  githubOrgUrl,
  pageSections,
} from "@/lib/site";
import { toggleTheme } from "@/lib/theme";
import { useLanguageSwitch } from "./controls";

type Icon = LucideIcon | typeof GitHubIcon;

type Item = {
  id: string;
  label: string;
  detail: string;
  // Other words that find it.
  keywords?: string;
  count?: number;
  // What stands in front of the name, and what fills the pane next to the list.
  mark: Icon | ReactNode;
  preview: ReactNode;
  run: () => void;
};

type Group = {
  id: "gallery" | "designs" | "palettes" | "page" | "actions";
  items: Item[];
  // Too many to list before anything is typed. Then the best few are shown.
  limit?: number;
};

const suggestions = ["a", "b", "c", "d", "e"] as const;

// Lets "الازرار" find "الأزرار", with or without vowel marks.
function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي");
}

function isIcon(mark: Item["mark"]): mark is Icon {
  return (
    typeof mark === "function" ||
    (typeof mark === "object" && mark !== null && "render" in mark)
  );
}

function BigIcon({ icon: Icon }: { icon: Icon }) {
  return (
    <span className="grid h-full place-items-center">
      <span className="grid size-28 place-items-center rounded-[2rem] bg-linear-to-b from-[#f0d488] to-sand text-ink shadow-[0_24px_60px_-20px_var(--glow)]">
        <Icon className="size-12" />
      </span>
    </span>
  );
}

function useGroups(): Group[] {
  const t = useTranslations("Search");
  const page = useTranslations("SideNav");
  const gallery = useTranslations("Gallery.sections");
  const texts = useTranslations("Designs");
  const colors = useTranslations("Palettes");
  const locale = useLocale();
  const { label: language, switchLanguage } = useLanguageSwitch();
  const go = useGo();

  return [
    {
      id: "gallery",
      items: gallerySections.map((section) => ({
        id: `section-${section}`,
        label: gallery(`${section}.title`),
        detail: gallery(`${section}.description`),
        keywords: section,
        count: sectionSize(section),
        mark: sectionIcons[section],
        preview: <SectionThumbnail section={section} className="h-full px-9" />,
        run: () => go(galleryHref(section)),
      })),
    },
    {
      id: "designs",
      limit: 8,
      items: designSections.flatMap((section) =>
        (designs[section] as Design[]).map((design) => ({
          id: `design-${section}-${design.id}`,
          label: design.name[locale],
          detail: texts("inSection", {
            section: gallery(`${section}.title`),
            style: texts(`styles.${design.style}`),
          }),
          keywords: [
            ...Object.values(design.name),
            texts(`${section}.${design.id}` as "hero.halden"),
            texts(`families.${design.family}`),
            texts(`modes.${design.mode}`),
          ].join(" "),
          mark: (
            <Image
              {...thumbnail(section, design.id)}
              alt=""
              unoptimized
              className="size-full object-cover"
            />
          ),
          preview: (
            <span className="grid h-full place-items-center p-5">
              <Image
                {...thumbnail(section, design.id)}
                alt=""
                unoptimized
                className="h-auto max-h-full w-full rounded-xl border border-line object-cover object-top"
              />
            </span>
          ),
          run: () => go(designHref(section, design.id)),
        })),
      ),
    },
    {
      id: "palettes",
      limit: 6,
      items: palettes.map((palette) => ({
        id: `palette-${palette.id}`,
        label: palette.name[locale],
        detail: colors("inGroup", {
          mood: colors(`moods.${palette.mood}`),
          hue: colors(`hues.${palette.hue}`),
        }),
        keywords: Object.values(palette.name).join(" "),
        mark: <PaletteStrip colors={palette.light} className="size-full" />,
        preview: (
          <span className="grid h-full place-items-center p-5">
            <PaletteSample
              colors={palette.light}
              className="w-full rounded-xl border border-line text-start"
            />
          </span>
        ),
        run: () => go(`${galleryHref("palettes")}#${palette.id}`),
      })),
    },
    {
      id: "page",
      items: pageSections.map((id) => ({
        id: `page-${id}`,
        label: page(id),
        detail: t(`pages.${id}`),
        mark: pageIcons[id],
        preview: <BigIcon icon={pageIcons[id]} />,
        run: () => go(`/#${id}`),
      })),
    },
    {
      id: "actions",
      items: [
        {
          id: "theme",
          label: t("toggleTheme"),
          detail: t("actionTexts.theme"),
          mark: SunMoon,
          preview: <BigIcon icon={SunMoon} />,
          run: toggleTheme,
        },
        {
          id: "language",
          label: language,
          detail: t("actionTexts.language"),
          mark: Languages,
          preview: <BigIcon icon={Languages} />,
          run: switchLanguage,
        },
        {
          id: "github",
          label: t("github"),
          detail: t("actionTexts.github"),
          mark: GitHubIcon,
          preview: <BigIcon icon={GitHubIcon} />,
          run: () => window.open(githubOrgUrl, "_blank", "noopener"),
        },
      ],
    },
  ];
}

// Every typed word has to be there. Names that start with it come first.
function search(groups: Group[], query: string): Group[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) return groups.filter((group) => !group.limit);

  return groups.flatMap((group) => {
    const found = group.items.filter((item) => {
      const text = normalize(
        `${item.label} ${item.detail} ${item.keywords ?? ""}`,
      );
      return words.every((word) => text.includes(word));
    });
    const early = (item: Item) =>
      Number(!normalize(item.label).startsWith(words[0]));
    const items = found
      .sort((a, b) => early(a) - early(b))
      .slice(0, group.limit);
    return items.length ? [{ ...group, items }] : [];
  });
}

export function SearchDialog({ onClose }: { onClose: () => void }) {
  const t = useTranslations("Search");
  const groups = useGroups();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);

  usePageLock(true);

  // A modal dialog keeps the focus inside. It goes back on closing.
  useEffect(() => {
    const element = dialog.current;
    const before = document.activeElement as HTMLElement | null;
    element?.showModal();
    input.current?.focus();
    return () => {
      element?.close();
      before?.focus({ preventScroll: true });
    };
  }, []);

  const shown = search(groups, query);
  const results = shown.flatMap((group) => group.items);
  const current = results[selected] as Item | undefined;

  function look(text: string) {
    setQuery(text);
    setSelected(0);
    list.current?.scrollTo(0, 0);
  }

  function choose(item: Item | undefined) {
    if (!item) return;
    item.run();
    onClose();
  }

  function move(step: number) {
    if (!results.length) return;
    const next = (selected + step + results.length) % results.length;
    setSelected(next);
    // The first one brings the name of its group along.
    if (next === 0) list.current?.scrollTo(0, 0);
    else {
      list.current
        ?.querySelectorAll("[role=option]")
        [next]?.scrollIntoView({ block: "nearest" });
    }
  }

  function onKeyDown(event: KeyboardEvent) {
    const actions: Record<string, () => void> = {
      ArrowDown: () => move(1),
      ArrowUp: () => move(-1),
      Enter: () => choose(current),
    };
    const action = actions[event.key];
    // Writing Arabic with an input method also uses Enter.
    if (!action || event.nativeEvent.isComposing) return;
    event.preventDefault();
    action();
  }

  return (
    <motion.dialog
      ref={dialog}
      aria-label={t("title")}
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      // A second Escape in a row closes it without asking.
      onClose={(event) => !event.currentTarget.open && onClose()}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none items-start justify-center bg-background/75 p-2.5 text-foreground backdrop-blur-md open:flex sm:p-6 sm:pt-[9vh]"
    >
      <motion.div
        initial={{ y: 24, scale: 0.97 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 12, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="flex max-h-full w-full max-w-[60rem] flex-col overflow-hidden rounded-[1.75rem] border border-line bg-raised shadow-(--shadow)"
      >
        <div className="flex shrink-0 items-center gap-3.5 border-b border-line ps-5 pe-3">
          <Search className="size-5.5 shrink-0 text-gold-text" />
          <input
            ref={input}
            type="text"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="search-results"
            aria-activedescendant={current && `search-${current.id}`}
            aria-label={t("placeholder")}
            placeholder={t("placeholder")}
            autoComplete="off"
            enterKeyHint="go"
            value={query}
            onChange={(event) => look(event.target.value)}
            onKeyDown={onKeyDown}
            className="h-16 w-full min-w-0 bg-transparent text-lg text-ellipsis outline-none placeholder:text-muted md:h-18"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t("close")}
            className="grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-300 hover:bg-foreground/10"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="grid h-[34rem] min-h-0 shrink grid-rows-[minmax(0,1fr)] md:grid-cols-[1fr_21rem]">
          <div
            ref={list}
            tabIndex={-1}
            className="overflow-y-auto overscroll-contain px-2.5 pb-3 outline-none"
          >
            <div id="search-results" role="listbox" aria-label={t("title")}>
              {shown.map((group) => (
                <div
                  key={group.id}
                  role="group"
                  aria-label={t(`groups.${group.id}`)}
                >
                  <p
                    aria-hidden="true"
                    className="px-3 pt-5 pb-2 text-sm font-medium text-muted"
                  >
                    {t(`groups.${group.id}`)}
                  </p>
                  {group.items.map((item) => {
                    const active = item === current;
                    const Mark = isIcon(item.mark) ? item.mark : null;
                    return (
                      <div
                        key={item.id}
                        id={`search-${item.id}`}
                        role="option"
                        aria-selected={active}
                        onPointerMove={() => setSelected(results.indexOf(item))}
                        onClick={() => choose(item)}
                        className={`flex cursor-pointer items-center gap-3.5 rounded-2xl p-2.5 transition-colors duration-150 ${active ? "bg-foreground/8" : ""}`}
                      >
                        <span
                          className={`grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl border transition-colors duration-150 ${
                            active && Mark
                              ? "border-sand bg-sand text-ink"
                              : "border-line bg-glass text-gold-text"
                          }`}
                        >
                          {Mark ? (
                            <Mark className="size-5" />
                          ) : (
                            (item.mark as ReactNode)
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate leading-snug font-semibold">
                            {item.label}
                          </span>
                          <span className="block truncate text-sm text-muted">
                            {item.detail}
                          </span>
                        </span>
                        {active ? (
                          <CornerDownLeft className="me-1.5 size-4.5 shrink-0 text-gold-text rtl:-scale-x-100" />
                        ) : (
                          item.count && (
                            <span className="me-0.5 min-w-8 rounded-full border border-line px-2 text-center text-sm text-muted tabular-nums">
                              {item.count}
                            </span>
                          )
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
            {results.length === 0 && (
              <div className="grid place-items-center px-4 py-16 text-center">
                <SearchX className="size-10 text-gold-text" />
                <p className="mt-5 max-w-96 text-muted">
                  {t("empty", { query: query.trim() })}
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {suggestions.map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        look(t(`suggestions.${key}`));
                        input.current?.focus();
                      }}
                      className="h-11 rounded-full border border-line px-5 font-medium transition-colors duration-300 hover:border-sand"
                    >
                      {t(`suggestions.${key}`)}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div
            aria-hidden="true"
            className="hidden min-h-0 border-s border-line p-3 md:block"
          >
            {current && (
              <div
                key={current.id}
                className="flex h-full animate-[fade-in_0.35s_both] flex-col overflow-hidden rounded-2xl border border-line bg-[radial-gradient(circle_at_50%_0%,var(--glow),transparent_75%)]"
              >
                <div className="min-h-0 flex-1">{current.preview}</div>
                <div className="border-t border-line p-5">
                  <p className="text-lg font-semibold">{current.label}</p>
                  <p className="mt-0.5 text-sm text-muted">{current.detail}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <p role="status" className="sr-only">
          {query && t("found", { count: results.length })}
        </p>

        <div className="hidden shrink-0 items-center gap-6 border-t border-line px-5 py-3 text-sm text-muted sm:flex">
          <Hint
            keys={[
              <ArrowUp key="up" className="size-3.5" />,
              <ArrowDown key="down" className="size-3.5" />,
            ]}
          >
            {t("move")}
          </Hint>
          <Hint keys={[<CornerDownLeft key="enter" className="size-3.5" />]}>
            {t("select")}
          </Hint>
          <Hint keys={["Esc"]}>{t("leave")}</Hint>
        </div>
      </motion.div>
    </motion.dialog>
  );
}

function Hint({ keys, children }: { keys: ReactNode[]; children: ReactNode }) {
  return (
    <span className="flex items-center gap-2">
      {keys.map((key, index) => (
        <kbd
          key={index}
          className="grid h-6 min-w-6 place-items-center rounded-md border border-line bg-glass px-1.5 font-sans text-xs"
        >
          {key}
        </kbd>
      ))}
      {children}
    </span>
  );
}
