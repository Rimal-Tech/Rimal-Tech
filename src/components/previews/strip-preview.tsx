"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRef } from "react";
import type { DesignSection } from "@/lib/site";
import { RotatingDesign, useRotation } from "./rotating-design";

// How wide a screen each section is shown on. Footers are taller than navbars,
// so they need a wider one to fit the cell.
const widths: Partial<Record<DesignSection, string>> = {
  navbar: "[--width:390px] sm:[--width:1030px]",
  footer: "[--width:1100px] sm:[--width:1330px]",
};

// Designs that fill their cell from edge to edge, with dots to choose one.
function StripPreview({ section }: { section: DesignSection }) {
  const t = useTranslations("Previews.designs");
  const locale = useLocale();
  const root = useRef<HTMLDivElement>(null);
  const { featured, current, choose } = useRotation(section, root);

  return (
    <div
      ref={root}
      className="absolute inset-0 overflow-hidden rounded-t-[1.75rem]"
    >
      <RotatingDesign
        section={section}
        design={featured[current]}
        className={`h-full ${widths[section]}`}
      />
      <div
        role="group"
        aria-label={t("choose")}
        className="absolute inset-x-0 bottom-3 mx-auto flex w-fit rounded-full bg-[#0a1433] px-2 shadow-lg"
      >
        {featured.map(({ id, name }, index) => (
          <button
            key={id}
            type="button"
            aria-pressed={index === current}
            aria-label={name[locale]}
            onClick={() => choose(index)}
            className="group grid h-11 w-9 place-items-center"
          >
            <span
              className={`h-2 rounded-full transition-[width,background-color] duration-300 ${index === current ? "w-5 bg-sand" : "w-2 bg-white/45 group-hover:bg-white"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export function NavbarPreview() {
  return <StripPreview section="navbar" />;
}

export function FooterPreview() {
  return <StripPreview section="footer" />;
}
