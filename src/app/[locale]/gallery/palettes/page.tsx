import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { SectionPage } from "@/components/gallery/section-page";
import { PaletteGallery } from "@/components/palettes/palette-gallery";
import { palettes } from "@/lib/palettes";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Gallery.sections.palettes");
  return { title: `${t("title")} | Rimal Tech`, description: t("description") };
}

export default async function PalettesPage() {
  const t = await getTranslations("Palettes");

  return (
    <SectionPage
      section="palettes"
      intro={t("intro", { count: palettes.length })}
    >
      <PaletteGallery />
    </SectionPage>
  );
}
