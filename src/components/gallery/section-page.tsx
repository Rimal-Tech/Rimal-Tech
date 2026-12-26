import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { SiteLink } from "@/components/ui/site-link";
import { sectionIcons } from "@/lib/section-icons";
import { galleryHref, gallerySections, type GallerySection } from "@/lib/site";
import { SectionTabs } from "./section-tabs";

// What every section of the gallery has around its designs: its name, the way
// to the other sections, and the next one at the end.
export function SectionPage({
  section,
  intro,
  children,
}: {
  section: GallerySection;
  intro: string;
  children: ReactNode;
}) {
  const t = useTranslations("Gallery");
  const Icon = sectionIcons[section];
  const place = gallerySections.indexOf(section);
  const next = gallerySections[(place + 1) % gallerySections.length];
  const NextIcon = sectionIcons[next];

  return (
    <main className="relative min-h-svh overflow-x-clip pt-28 pb-24 lg:pt-36">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[36rem] bg-[radial-gradient(50%_60%_at_50%_0%,var(--glow),transparent)]"
      />
      <div className="page-width relative">
        <SectionTabs current={section} />

        <header className="mt-10 mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between lg:mt-14">
          <div className="flex items-center gap-5 lg:shrink-0">
            <span className="glass grid size-16 shrink-0 place-items-center rounded-2xl text-gold-text md:size-20 md:rounded-3xl">
              <Icon className="size-7 md:size-9" />
            </span>
            <h1 className="h-section">{t(`sections.${section}.title`)}</h1>
          </div>
          <p className="max-w-[36rem] leading-relaxed text-muted md:text-lg">
            {intro}
          </p>
        </header>

        {children}

        <SiteLink
          href={galleryHref(next)}
          className="glass group mt-24 flex items-center gap-4 rounded-[1.75rem] p-5 transition-colors duration-300 hover:border-sand md:gap-6 md:p-8"
        >
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sand text-ink md:size-16">
            <NextIcon className="size-6 md:size-7" />
          </span>
          <span className="min-w-0">
            <span className="block text-sm text-muted">{t("next")}</span>
            <span className="block text-2xl font-semibold md:text-4xl">
              {t(`sections.${next}.title`)}
            </span>
          </span>
          <ArrowRight className="ms-auto size-7 shrink-0 text-gold-text transition-transform duration-300 group-hover:translate-x-1.5 rtl:hidden" />
          <ArrowLeft className="ms-auto size-7 shrink-0 text-gold-text transition-transform duration-300 group-hover:-translate-x-1.5 ltr:hidden" />
        </SiteLink>
      </div>
    </main>
  );
}
