import { useTranslations } from "next-intl";
import { LogoMark } from "@/components/ui/logo";
import { gallerySectionTarget } from "@/lib/site";

const groups = [
  { title: "product", links: ["features", "pricing"] },
  { title: "company", links: ["about", "jobs"] },
] as const;

export function FooterPreview() {
  const t = useTranslations("Previews.footer");
  const href = `#${gallerySectionTarget("footer")}`;

  return (
    <div className="flex h-full flex-col justify-end px-6 pt-6">
      {/* The end of the page above it. */}
      <div
        aria-hidden="true"
        className="mb-4 flex min-h-0 flex-1 gap-3 mask-[linear-gradient(transparent,#000)] *:flex-1 *:rounded-xl *:bg-foreground/7"
      >
        <span />
        <span />
        <span />
      </div>
      <div className="relative grid w-full grid-cols-[1.4fr_1fr_1fr] gap-5 overflow-hidden rounded-t-2xl border border-b-0 border-line bg-background/50 p-5 pb-6">
        <LogoMark className="h-10 transition-transform duration-500 hover:-rotate-6" />
        {groups.map(({ title, links }) => (
          <div key={title}>
            <p className="text-sm font-semibold">{t(title)}</p>
            <ul className="mt-1.5 text-sm text-muted">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href={href}
                    className="inline-block py-1 transition-[translate,color] duration-300 hover:translate-x-1 hover:text-gold-text rtl:hover:-translate-x-1"
                  >
                    {t(link)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <span className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-sand to-transparent" />
      </div>
    </div>
  );
}
