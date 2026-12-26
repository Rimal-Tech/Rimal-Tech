import { Bug, CodeXml, Scale } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { LanguageSwitcher, ThemeToggle } from "@/components/nav/controls";
import { GitHubIcon } from "@/components/ui/github-icon";
import { Logo } from "@/components/ui/logo";
import { SiteLink } from "@/components/ui/site-link";
import { sectionSize } from "@/lib/designs";
import { navIcons, sectionIcons } from "@/lib/section-icons";
import {
  galleryHref,
  gallerySections,
  githubOrgUrl,
  githubRepoUrl,
  navLinks,
} from "@/lib/site";
import { BackToTop } from "./back-to-top";
import { Wordmark } from "./wordmark";

const community = [
  { key: "github", href: githubOrgUrl, icon: GitHubIcon },
  { key: "repository", href: githubRepoUrl, icon: CodeXml },
  { key: "issues", href: `${githubRepoUrl}/issues`, icon: Bug },
  { key: "license", href: `${githubRepoUrl}/blob/main/LICENSE`, icon: Scale },
] as const;

function FooterLink({
  href,
  icon: Icon,
  children,
}: {
  href: string;
  icon: (typeof navIcons)["home"] | typeof GitHubIcon;
  children: ReactNode;
}) {
  // Ours start with a slash.
  const Anchor = href.startsWith("/") ? SiteLink : "a";

  return (
    <li>
      <Anchor
        href={href}
        className="group inline-flex min-h-11 items-center gap-3 text-muted transition-colors duration-300 hover:text-foreground"
      >
        <Icon className="size-4.5 shrink-0 text-gold-text transition-transform duration-300 group-hover:scale-115" />
        {children}
      </Anchor>
    </li>
  );
}

function FooterGroup({
  title,
  className = "",
  children,
}: {
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <h2 className="mb-4 text-lg font-semibold">{title}</h2>
      {children}
    </div>
  );
}

// The sections of the gallery, in tiles that share their borders.
function SectionTiles() {
  const t = useTranslations("Gallery.sections");

  return (
    <ul className="grid flex-1 grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3">
      {gallerySections.map((section) => {
        const Icon = sectionIcons[section];
        return (
          <li key={section} className="bg-raised last:max-sm:col-span-2">
            <SiteLink
              href={galleryHref(section)}
              className="group flex h-full min-h-16 items-center gap-3 p-3 -outline-offset-4 transition-colors duration-300 hover:bg-sand/12 sm:p-4"
            >
              <Icon className="size-5 shrink-0 text-gold-text transition-transform duration-300 group-hover:scale-115" />
              <span className="min-w-0 text-[0.95rem] leading-snug font-medium">
                {t(`${section}.title`)}
              </span>
              <span className="ms-auto text-sm text-muted tabular-nums max-[22rem]:hidden">
                {sectionSize(section)}
              </span>
            </SiteLink>
          </li>
        );
      })}
    </ul>
  );
}

// The name of the organization, half buried: "rimal" is Arabic for sands.
function Dunes() {
  return (
    <div className="relative mt-10 sm:mt-14">
      <div className="page-width">
        <Wordmark />
      </div>
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[38%] w-full"
      >
        <defs>
          <linearGradient id="dune-far" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#f0d488" />
            <stop offset="1" stopColor="#a87f22" />
          </linearGradient>
          <linearGradient id="dune-near" x1="1" x2="0" y1="0" y2="1">
            <stop stopColor="#d9b354" />
            <stop offset="1" stopColor="#7d5c12" />
          </linearGradient>
        </defs>
        <path
          fill="url(#dune-far)"
          d="M0 120C190 50 330 60 520 128S880 196 1060 96 1330 30 1440 74V220H0Z"
        />
        <path
          fill="url(#dune-near)"
          d="M0 176C220 214 380 196 600 136S1010 92 1180 152 1380 196 1440 180V220H0Z"
        />
        <path
          fill="var(--raised)"
          d="M0 200C260 168 440 176 700 204S1210 214 1440 192V221H0Z"
        />
      </svg>
    </div>
  );
}

export function Footer() {
  const t = useTranslations("Footer");
  const nav = useTranslations("Navigation");

  return (
    <footer className="relative overflow-hidden rounded-t-[2.5rem] border-t border-line bg-raised md:rounded-t-[4rem]">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(50%_100%_at_50%_0%,var(--glow),transparent)] opacity-70"
      />

      <div className="page-width relative pt-14 md:pt-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Logo />
            <p className="mt-2 max-w-[34rem] text-lg leading-relaxed text-muted">
              {t("about")}
            </p>
          </div>
          <a
            href={githubOrgUrl}
            className="shine inline-flex h-13 shrink-0 items-center justify-center gap-3 self-start rounded-full bg-linear-to-b from-[#f0d488] to-sand px-7 font-semibold text-ink md:self-center"
          >
            <GitHubIcon />
            {t("contribute")}
          </a>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 md:mt-16 lg:grid-cols-[1.9fr_0.7fr_1fr] lg:gap-x-14">
          <FooterGroup
            title={t("gallery")}
            className="col-span-2 flex flex-col lg:col-span-1"
          >
            <SectionTiles />
          </FooterGroup>

          <FooterGroup title={t("site")}>
            <ul>
              {navLinks.map(({ key, href }) => (
                <FooterLink key={key} href={href} icon={navIcons[key]}>
                  {nav(key)}
                </FooterLink>
              ))}
            </ul>
          </FooterGroup>

          <FooterGroup title={t("community")}>
            <ul>
              {community.map(({ key, href, icon }) => (
                <FooterLink key={key} href={href} icon={icon}>
                  {t(key)}
                </FooterLink>
              ))}
            </ul>
          </FooterGroup>
        </div>
      </div>

      <Dunes />

      <div className="page-width relative flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pt-2 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <p className="text-sm text-muted">
          <bdi>{t("copyright")}</bdi>
        </p>
        <div
          role="group"
          aria-label={t("controls")}
          className="flex items-center max-sm:-ms-3 max-sm:w-full"
        >
          <LanguageSwitcher />
          <ThemeToggle />
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
