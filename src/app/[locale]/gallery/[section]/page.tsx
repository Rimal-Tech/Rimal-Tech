import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { DesignGallery } from "@/components/gallery/design-gallery";
import { SectionPage } from "@/components/gallery/section-page";
import { designs, isDesignSection, worksInPlace } from "@/lib/designs";
import { designSections } from "@/lib/site";

// Every section is built ahead of time, and the curtain covers the short wait.
export const instant = false;

export function generateStaticParams() {
  return designSections.map((section) => ({ section }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/gallery/[section]">): Promise<Metadata> {
  const { section } = await params;
  if (!isDesignSection(section)) notFound();
  const t = await getTranslations("Gallery.sections");
  return {
    title: `${t(`${section}.title`)} | Rimal Tech`,
    description: t(`${section}.description`),
  };
}

export default async function DesignsPage({
  params,
}: PageProps<"/[locale]/gallery/[section]">) {
  const { section } = await params;
  if (!isDesignSection(section)) notFound();
  const t = await getTranslations("Designs");

  return (
    <SectionPage
      section={section}
      intro={t(worksInPlace(section) ? "introInPlace" : "intro", {
        count: designs[section].length,
      })}
    >
      <DesignGallery section={section} />
    </SectionPage>
  );
}
