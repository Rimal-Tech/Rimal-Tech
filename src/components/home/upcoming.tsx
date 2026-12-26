import { useTranslations } from "next-intl";
import { GlowGroup } from "@/components/ui/glow-group";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { upcomingProjects } from "@/lib/site";
import { IconsVisual, TemplatesVisual, ThemesVisual } from "./upcoming-visuals";

const visuals = {
  templates: TemplatesVisual,
  themes: ThemesVisual,
  icons: IconsVisual,
};

export function Upcoming() {
  const t = useTranslations("Upcoming");

  return (
    <section id="upcoming" className="section-space overflow-x-clip">
      <div className="page-width">
        <SectionHeading title={t("title")} description={t("description")} />

        <GlowGroup className="mt-14 grid gap-4 md:grid-cols-3 lg:mt-20">
          {upcomingProjects.map((project, index) => {
            const Visual = visuals[project];
            return (
              <li key={project}>
                <Reveal delay={index * 0.1} className="h-full">
                  <article className="glow-card group glass flex h-full min-h-[29rem] flex-col justify-end overflow-hidden rounded-[1.75rem]">
                    {/* Out of focus, because it isn't finished yet. */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-80 scale-110 p-8 blur-[6px] transition-[filter,scale] duration-700 ease-out-expo group-hover:scale-105 group-hover:blur-[2px]"
                    >
                      <Visual />
                    </div>
                    <div className="absolute inset-0 bg-linear-to-t from-background from-26% via-background/60 via-42% to-transparent to-62%" />
                    <span className="absolute start-6 top-6 animate-[breathe_3s_ease-in-out_infinite] rounded-full bg-background/80 px-4 py-1.5 text-sm font-semibold text-gold-text shadow-[0_0_0_1px_rgb(201_160_58/0.45),0_0_18px_rgb(201_160_58/0.3)]">
                      {t("badge")}
                    </span>
                    <div className="relative p-7">
                      <h3 className="text-2xl font-semibold">
                        {t(`projects.${project}.title`)}
                      </h3>
                      <p className="mt-2.5 leading-relaxed text-muted">
                        {t(`projects.${project}.description`)}
                      </p>
                    </div>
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
