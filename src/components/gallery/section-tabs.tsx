"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { SiteLink } from "@/components/ui/site-link";
import { sectionIcons } from "@/lib/section-icons";
import { galleryHref, gallerySections, type GallerySection } from "@/lib/site";

export function SectionTabs({ current }: { current: GallerySection }) {
  const t = useTranslations("Gallery.sections");
  const label = useTranslations("Search.groups");
  const row = useRef<HTMLUListElement>(null);

  // Bring the current one into view without moving the page.
  useEffect(() => {
    const list = row.current;
    const tab = list?.querySelector("[aria-current]");
    if (!list || !tab) return;
    const [outer, inner] = [
      list.getBoundingClientRect(),
      tab.getBoundingClientRect(),
    ];
    list.scrollLeft +=
      inner.left + inner.width / 2 - (outer.left + outer.width / 2);
  }, [current]);

  return (
    <nav aria-label={label("gallery")}>
      <ul
        ref={row}
        className="scroll-row -mx-5 flex gap-2 px-5 py-1 md:-mx-12 md:px-12 xl:mx-0 xl:justify-between xl:px-0"
      >
        {gallerySections.map((section) => {
          const Icon = sectionIcons[section];
          const active = section === current;
          return (
            <li key={section} className="shrink-0">
              <SiteLink
                href={galleryHref(section)}
                aria-current={active ? "page" : undefined}
                className={`flex h-11 items-center gap-2 rounded-full border px-4 text-[0.95rem] whitespace-nowrap transition-colors duration-300 xl:px-3.5 ${
                  active
                    ? "border-transparent bg-foreground font-semibold text-background"
                    : "border-line text-muted hover:border-sand hover:text-foreground"
                }`}
              >
                <Icon className="size-4" />
                {t(`${section}.title`)}
              </SiteLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
