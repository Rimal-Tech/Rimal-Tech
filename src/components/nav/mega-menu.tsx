"use client";

import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { SectionThumbnail } from "@/components/previews/section-thumbnail";
import { PaletteStrip } from "@/components/palettes/palette-strip";
import { SiteLink } from "@/components/ui/site-link";
import { sectionSize } from "@/lib/designs";
import { palettes } from "@/lib/palettes";
import { sectionIcons } from "@/lib/section-icons";
import { galleryHref, gallerySections, type GallerySection } from "@/lib/site";

const strips = palettes.filter((_, index) => index % 9 === 1).slice(0, 4);

const ease = [0.16, 1, 0.3, 1] as const;

export function MegaMenu({ onNavigate }: { onNavigate: () => void }) {
  const t = useTranslations("Gallery.sections");
  const nav = useTranslations("Navigation");
  const [preview, setPreview] = useState<GallerySection>("hero");

  return (
    <motion.div
      initial={{ opacity: 0, y: -12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.98 }}
      transition={{ duration: 0.35, ease }}
      className="absolute inset-x-0 top-full pt-3"
    >
      <div className="grid grid-cols-[1fr_19rem] gap-3 rounded-3xl border border-line bg-raised p-3 shadow-(--shadow)">
        <ul className="grid grid-cols-2 gap-1">
          {gallerySections.map((section, index) => {
            const Icon = sectionIcons[section];
            return (
              <motion.li
                key={section}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.03 * index, ease }}
                className="last:col-span-2"
              >
                <SiteLink
                  href={galleryHref(section)}
                  onFollow={onNavigate}
                  onPointerEnter={() => setPreview(section)}
                  onFocus={() => setPreview(section)}
                  className={`flex items-center gap-4 rounded-2xl p-3 transition-colors duration-300 ${preview === section ? "bg-foreground/7" : ""}`}
                >
                  <span
                    className={`grid size-11 shrink-0 place-items-center rounded-xl border transition-colors duration-300 ${
                      preview === section
                        ? "border-sand bg-sand text-ink"
                        : "border-line text-gold-text"
                    }`}
                  >
                    <Icon className="size-5" />
                  </span>
                  <span>
                    <span className="block font-semibold">
                      {t(`${section}.title`)}
                    </span>
                    <span className="block text-sm text-muted">
                      {t(`${section}.description`)}
                    </span>
                  </span>
                  {section === "palettes" && (
                    <span className="ms-auto flex gap-2">
                      {strips.map((palette) => (
                        <PaletteStrip
                          key={palette.id}
                          colors={palette.light}
                          className="h-8 w-16 rounded-lg"
                        />
                      ))}
                    </span>
                  )}
                  <span
                    className={`text-sm text-muted tabular-nums ${section === "palettes" ? "ms-2" : "ms-auto"}`}
                  >
                    {sectionSize(section)}
                  </span>
                </SiteLink>
              </motion.li>
            );
          })}
        </ul>

        <SiteLink
          href="/#gallery"
          onFollow={onNavigate}
          className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-[radial-gradient(circle_at_50%_0%,var(--glow),transparent_70%)]"
        >
          <div className="relative flex-1">
            <AnimatePresence initial={false}>
              <motion.div
                key={preview}
                initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)" }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  filter: "blur(0px)",
                  transitionEnd: { filter: "none" },
                }}
                exit={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
                transition={{ duration: 0.4, ease }}
                className="absolute inset-0"
              >
                <SectionThumbnail section={preview} className="h-full px-8" />
              </motion.div>
            </AnimatePresence>
          </div>
          <span className="flex items-center justify-between border-t border-line px-5 py-4 font-medium">
            {nav("allSections")}
            <ArrowUpRight className="size-5 text-gold-text transition-transform duration-300 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
          </span>
        </SiteLink>
      </div>
    </motion.div>
  );
}
