import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ComponentType } from "react";
import { AnimationsPreview } from "@/components/previews/animations-preview";
import { ButtonsPreview } from "@/components/previews/buttons-preview";
import { CardsPreview } from "@/components/previews/cards-preview";
import { FormsPreview } from "@/components/previews/forms-preview";
import { HeroPreview } from "@/components/previews/hero-preview";
import { LinksPreview } from "@/components/previews/links-preview";
import { PalettesPreview } from "@/components/previews/palettes-preview";
import {
  FooterPreview,
  NavbarPreview,
} from "@/components/previews/strip-preview";
import { GlowGroup } from "@/components/ui/glow-group";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SiteLink } from "@/components/ui/site-link";
import { sectionIcons } from "@/lib/section-icons";
import { galleryHref, gallerySections, type GallerySection } from "@/lib/site";

const cells: Record<GallerySection, { Preview: ComponentType; span: string }> =
  {
    hero: { Preview: HeroPreview, span: "sm:col-span-2 lg:row-span-2" },
    navbar: { Preview: NavbarPreview, span: "sm:col-span-2" },
    buttons: { Preview: ButtonsPreview, span: "" },
    links: { Preview: LinksPreview, span: "" },
    cards: { Preview: CardsPreview, span: "lg:row-span-2" },
    animations: {
      Preview: AnimationsPreview,
      span: "sm:col-span-2 max-lg:order-1",
    },
    forms: { Preview: FormsPreview, span: "lg:row-span-2" },
    footer: { Preview: FooterPreview, span: "sm:col-span-2 max-lg:order-2" },
    palettes: {
      Preview: PalettesPreview,
      span: "sm:col-span-2 lg:col-span-4 max-lg:order-3",
    },
  };

export function Gallery() {
  const t = useTranslations("Gallery");

  return (
    <section id="gallery" className="section-space relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-1/4 mx-auto h-[70%] max-w-[90rem] bg-[radial-gradient(closest-side,rgb(37_66_148/0.28),transparent)] light:opacity-30"
      />
      <div className="page-width relative">
        <SectionHeading title={t("title")} description={t("description")} />

        <GlowGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:auto-rows-[19.5rem] lg:grid-cols-4">
          {gallerySections.map((section, index) => {
            const { Preview, span } = cells[section];
            const Icon = sectionIcons[section];
            return (
              <li key={section} className={`min-w-0 ${span}`}>
                <Reveal delay={(index % 4) * 0.06} className="h-full">
                  <article className="glow-card glass flex h-full flex-col rounded-[1.75rem]">
                    <div className="relative z-1 min-h-52 flex-1 lg:min-h-0">
                      <Preview />
                    </div>
                    <SiteLink
                      href={galleryHref(section)}
                      className="group/browse relative z-1 flex items-center gap-3 rounded-b-[1.75rem] border-t border-line px-5 py-4"
                    >
                      <Icon className="size-5 shrink-0 text-gold-text" />
                      <h3 className="font-semibold">
                        {t(`sections.${section}.title`)}
                      </h3>
                      <span className="ms-auto flex items-center gap-1.5 text-sm whitespace-nowrap text-muted transition-colors duration-300 group-hover/browse:text-gold-text">
                        <span
                          className={
                            span.includes("col-span-2") ? "" : "sr-only"
                          }
                        >
                          {t("browse")}
                        </span>
                        <ArrowUpRight className="size-4.5 transition-transform duration-300 group-hover/browse:-translate-y-0.5 rtl:-scale-x-100" />
                      </span>
                    </SiteLink>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </GlowGroup>
      </div>
    </section>
  );
}
