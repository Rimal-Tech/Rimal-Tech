import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { GitHubIcon } from "@/components/ui/github-icon";
import { Logo } from "@/components/ui/logo";
import {
  gallerySectionTarget,
  gallerySections,
  githubOrgUrl,
  githubRepoUrl,
  navLinks,
} from "@/lib/site";
import { Wordmark } from "./wordmark";

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <a
        href={href}
        className="inline-flex min-h-10 items-center gap-2 text-muted transition-[color,translate] duration-300 hover:translate-x-1 hover:text-foreground rtl:hover:-translate-x-1"
      >
        {children}
      </a>
    </li>
  );
}

function FooterGroup({
  title,
  className = "",
  listClassName = "",
  children,
}: {
  title: string;
  className?: string;
  listClassName?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <h2 className="font-semibold">{title}</h2>
      <ul className={`mt-3 ${listClassName}`}>{children}</ul>
    </div>
  );
}

export function Footer() {
  const t = useTranslations("Footer");
  const nav = useTranslations("Navigation");
  const gallery = useTranslations("Gallery.sections");

  return (
    <footer className="relative overflow-hidden">
      <div className="page-width">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 border-t border-line pt-16 lg:grid-cols-[1.6fr_0.7fr_1.3fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-5 max-w-80 leading-relaxed text-muted">
              {t("about")}
            </p>
          </div>

          <FooterGroup title={t("site")}>
            {navLinks.map(({ key, target }) => (
              <FooterLink key={key} href={`#${target}`}>
                {nav(key)}
              </FooterLink>
            ))}
          </FooterGroup>

          <FooterGroup
            title={t("gallery")}
            listClassName="grid gap-x-6 sm:grid-cols-2"
          >
            {gallerySections.map((section) => (
              <FooterLink
                key={section}
                href={`#${gallerySectionTarget(section)}`}
              >
                {gallery(`${section}.title`)}
              </FooterLink>
            ))}
          </FooterGroup>

          <FooterGroup
            title={t("community")}
            className="col-span-2 lg:col-span-1"
          >
            <FooterLink href={githubOrgUrl}>
              <GitHubIcon />
              {t("github")}
            </FooterLink>
            <FooterLink href={githubRepoUrl}>{t("repository")}</FooterLink>
            <FooterLink href={`${githubRepoUrl}/blob/main/LICENSE`}>
              {t("license")}
            </FooterLink>
          </FooterGroup>
        </div>

        <Wordmark />

        <p className="border-t border-line py-7 text-sm text-muted">
          <bdi>{t("copyright")}</bdi>
        </p>
      </div>
    </footer>
  );
}
