"use client";

import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useActiveSection } from "@/lib/scroll";
import { pageSections } from "@/lib/site";

export function SideNav() {
  const t = useTranslations("SideNav");
  const active = useActiveSection(pageSections);

  return (
    <nav
      aria-label={t("label")}
      className="fixed end-3 top-1/2 z-40 hidden -translate-y-1/2 lg:block"
    >
      <ul>
        {pageSections.map((id) => (
          <li key={id} className="group relative">
            <a
              href={`#${id}`}
              aria-label={t(id)}
              aria-current={active === id ? "true" : undefined}
              className="grid h-9 w-6 place-items-center"
            >
              <motion.span
                animate={{ height: active === id ? 26 : 6 }}
                transition={{ type: "spring", stiffness: 300, damping: 26 }}
                className={`w-1.5 rounded-full transition-colors duration-300 ${
                  active === id
                    ? "bg-sand shadow-[0_0_14px_var(--color-sand)]"
                    : "bg-foreground/30 group-hover:bg-foreground/70"
                }`}
              />
            </a>
            <span
              aria-hidden="true"
              className="glass pointer-events-none absolute end-8 top-1/2 -translate-y-1/2 rounded-lg px-3 py-1.5 text-sm whitespace-nowrap opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            >
              {t(id)}
            </span>
          </li>
        ))}
      </ul>
    </nav>
  );
}
