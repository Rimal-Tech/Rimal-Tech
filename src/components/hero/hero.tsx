import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button-link";
import { GitHubIcon } from "@/components/ui/github-icon";
import { Magnetic } from "@/components/ui/magnetic";
import { githubOrgUrl } from "@/lib/site";
import { HeroStage } from "./hero-stage";
import { IntroItem } from "./intro-item";
import { LetterTitle } from "./letter-title";

export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col overflow-clip pt-[46.5svh] md:pt-[48svh] text-center"
    >
      <HeroStage />
      <div className="page-width relative">
        <LetterTitle lines={[t("titleFirst"), t("titleSecond")]} />
        <IntroItem delay={1.5}>
          <p className="mx-auto mt-5 max-w-[36rem] text-lg leading-relaxed text-muted md:text-xl md:leading-relaxed">
            {t("description")}
          </p>
        </IntroItem>
        <IntroItem
          delay={1.7}
          className="mt-7 flex flex-wrap items-center justify-center gap-3.5"
        >
          <Magnetic>
            <ButtonLink href="#gallery">{t("explore")}</ButtonLink>
          </Magnetic>
          <Magnetic>
            <ButtonLink href={githubOrgUrl} variant="glass">
              <GitHubIcon />
              {t("github")}
            </ButtonLink>
          </Magnetic>
        </IntroItem>
      </div>
      <IntroItem delay={2.3} className="relative mt-auto pt-6 pb-4">
        <a
          href="#about"
          className="inline-flex flex-col items-center gap-2 rounded-lg px-4 text-sm text-muted transition-colors hover:text-foreground"
        >
          {t("scroll")}
          <span className="relative h-8 w-0.5 overflow-hidden rounded-full bg-foreground/15">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[grain-fall_1.8s_ease-in-out_infinite] bg-linear-to-b from-transparent to-sand" />
          </span>
        </a>
      </IntroItem>
    </section>
  );
}
