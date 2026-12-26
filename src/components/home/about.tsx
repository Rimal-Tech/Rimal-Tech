import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import { routing } from "@/i18n/routing";
import { gallerySections, liveComponents } from "@/lib/site";
import { CountUp } from "./count-up";
import { Statement } from "./statement";
import {
  LanguagesVisual,
  LiveVisual,
  OpenVisual,
  VisionVisual,
} from "./value-visuals";

const stats = [
  { key: "components", value: liveComponents.length },
  { key: "sections", value: gallerySections.length },
  { key: "languages", value: routing.locales.length },
  { key: "open", value: 100, suffix: "%" },
] as const;

const values = [
  { key: "vision", Visual: VisionVisual },
  { key: "open", Visual: OpenVisual },
  { key: "live", Visual: LiveVisual },
  { key: "languages", Visual: LanguagesVisual },
] as const;

export function About() {
  const t = useTranslations("About");

  return (
    <section id="about" className="section-space overflow-x-clip">
      <div className="page-width">
        <h2 className="mb-7 text-xl font-medium text-gold-text">
          {t("title")}
        </h2>
        <Statement text={t("statement")} />

        <dl className="mt-24 grid grid-cols-2 gap-x-6 gap-y-12 lg:mt-36 lg:grid-cols-4 lg:gap-x-10">
          {stats.map(({ key, value, ...rest }, index) => (
            <Reveal
              key={key}
              delay={index * 0.08}
              className="flex flex-col-reverse justify-end border-t border-line pt-6"
            >
              <dt className="mt-3 max-w-52 leading-relaxed text-muted">
                {t(`stats.${key}`)}
              </dt>
              <dd className="text-6xl leading-none font-semibold tracking-[-0.05em] md:text-8xl">
                <CountUp value={value} {...rest} />
              </dd>
            </Reveal>
          ))}
        </dl>

        <ul className="mt-24 grid gap-5 sm:grid-cols-2 lg:mt-36 xl:grid-cols-4">
          {values.map(({ key, Visual }, index) => (
            <li key={key}>
              <Reveal delay={index * 0.08} className="h-full">
                <TiltCard className="glass rounded-[1.75rem] p-7">
                  <Visual />
                  <h3 className="mt-7 text-2xl font-semibold">
                    {t(`values.${key}.title`)}
                  </h3>
                  <p className="mt-2.5 leading-relaxed text-muted">
                    {t(`values.${key}.description`)}
                  </p>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
