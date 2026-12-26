import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { SiteLink } from "@/components/ui/site-link";
import { galleryHref } from "@/lib/site";

export function LinksPreview() {
  const t = useTranslations("Previews.links");
  const href = galleryHref("links");

  return (
    <div className="flex h-full flex-col items-start justify-center gap-6 px-8 text-lg font-medium">
      <SiteLink
        href={href}
        className="relative after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-[right_center] after:scale-x-0 after:bg-sand after:transition-transform after:duration-500 after:ease-out-expo hover:after:origin-[left_center] hover:after:scale-x-100 rtl:after:origin-[left_center] rtl:hover:after:origin-[right_center]"
      >
        {t("underline")}
      </SiteLink>
      <SiteLink
        href={href}
        className="relative isolate -mx-2 px-2 transition-colors duration-300 before:absolute before:inset-x-0 before:bottom-0 before:-z-10 before:h-1/3 before:rounded-sm before:bg-sand/50 before:transition-[height,background-color] before:duration-400 before:ease-out-expo hover:text-ink hover:before:h-full hover:before:bg-sand"
      >
        {t("highlight")}
      </SiteLink>
      <SiteLink href={href} className="group/link flex items-center gap-2.5">
        {t("arrow")}
        <span className="grid size-7 place-items-center overflow-hidden rounded-full border border-line transition-colors duration-300 group-hover/link:border-sand group-hover/link:bg-sand group-hover/link:text-ink">
          <ArrowRight className="size-4 transition-transform duration-300 group-hover/link:translate-x-0.5 rtl:hidden" />
          <ArrowLeft className="size-4 transition-transform duration-300 group-hover/link:-translate-x-0.5 ltr:hidden" />
        </span>
      </SiteLink>
    </div>
  );
}
