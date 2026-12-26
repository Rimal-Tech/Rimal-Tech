"use client";

import { motion, type Variants } from "motion/react";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { GitHubIcon } from "@/components/ui/github-icon";
import { LogoMark } from "@/components/ui/logo";
import { scrollToSection, usePageLock } from "@/lib/scroll";
import { githubOrgUrl, navLinks } from "@/lib/site";
import { LanguageSwitcher } from "./controls";

const ease = [0.76, 0, 0.24, 1] as const;

const sheet: Variants = {
  closed: {
    clipPath: "inset(0% 0% 100% 0%)",
    transition: { duration: 0.6, ease, when: "afterChildren" },
  },
  open: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: {
      duration: 0.8,
      ease,
      delayChildren: 0.3,
      staggerChildren: 0.07,
    },
  },
};

const line: Variants = {
  closed: { y: "110%", rotate: 6, transition: { duration: 0.25 } },
  open: {
    y: 0,
    rotate: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
};

const fade: Variants = {
  closed: { opacity: 0, transition: { duration: 0.2 } },
  open: { opacity: 1, transition: { duration: 0.8 } },
};

export function MobileMenu({ onClose }: { onClose: () => void }) {
  const t = useTranslations("Navigation");
  usePageLock(true);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    addEventListener("keydown", onKeyDown);
    return () => removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <motion.div
      id="mobile-menu"
      variants={sheet}
      initial="closed"
      animate="open"
      exit="closed"
      data-lenis-prevent
      className="fixed inset-0 z-40 flex flex-col overflow-x-hidden overflow-y-auto bg-raised px-6 pt-28 pb-8 lg:hidden"
    >
      <motion.div
        variants={fade}
        aria-hidden="true"
        className="absolute -end-24 bottom-10 opacity-10"
      >
        <LogoMark className="h-[26rem] opacity-10" />
      </motion.div>
      <nav aria-label={t("label")} className="relative">
        <ul>
          {navLinks.map(({ key, target }) => (
            <li key={key} className="overflow-hidden border-b border-line">
              <motion.a
                variants={line}
                href={`#${target}`}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  scrollToSection(target);
                  onClose();
                }}
                className="block origin-[left_bottom] py-4 text-[2.1rem] leading-normal font-semibold rtl:origin-[right_bottom]"
              >
                {t(key)}
              </motion.a>
            </li>
          ))}
        </ul>
      </nav>
      <motion.div
        variants={fade}
        className="relative mt-auto flex items-center justify-between pt-10"
      >
        <LanguageSwitcher />
        <a
          href={githubOrgUrl}
          className="flex h-10 items-center gap-2 rounded-full px-3 text-sm font-medium"
        >
          <GitHubIcon />
          GitHub
        </a>
      </motion.div>
    </motion.div>
  );
}
