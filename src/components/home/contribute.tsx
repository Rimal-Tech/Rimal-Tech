import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button-link";
import { GitHubIcon } from "@/components/ui/github-icon";
import { Magnetic } from "@/components/ui/magnetic";
import { Reveal } from "@/components/ui/reveal";
import { githubOrgUrl } from "@/lib/site";
import { SilkCanvas } from "./silk-canvas";

export function Contribute() {
  const t = useTranslations("Contribute");

  return (
    <section
      id="contribute"
      className="relative grid min-h-[110svh] place-items-center overflow-hidden py-40 text-center"
    >
      <SilkCanvas />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(58rem_24rem_at_50%_50%,var(--background)_35%,transparent)] opacity-85"
      />
      <Reveal className="page-width relative">
        <h2 className="mx-auto max-w-[56rem] text-[clamp(2.6rem,7vw,6rem)] leading-[1.3] font-bold ltr:leading-[1.05] ltr:tracking-[-0.045em]">
          {t("title")}
        </h2>
        <p className="mx-auto mt-6 mb-11 max-w-[36rem] text-lg leading-relaxed md:text-xl md:leading-relaxed">
          {t("description")}
        </p>
        <div className="flex justify-center">
          <Magnetic>
            <ButtonLink href={githubOrgUrl} className="h-15 px-9 text-lg">
              <GitHubIcon />
              {t("action")}
            </ButtonLink>
          </Magnetic>
        </div>
      </Reveal>
    </section>
  );
}
