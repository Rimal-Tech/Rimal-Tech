"use client";

import type { ComponentProps } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { useGo } from "@/lib/navigation";
import { isPageLocked, scrollToSection } from "@/lib/scroll";

type Props = Omit<ComponentProps<"a">, "href"> & {
  href: string;
  // Runs when the link is followed here, not when it opens in a new tab.
  onFollow?: () => void;
};

// A link to a page of this site or a section of one, written without a locale.
export function SiteLink({ href, onFollow, ...props }: Props) {
  const pathname = usePathname();
  const go = useGo();
  const [path, section] = href.split("#");

  // Lenis scrolls to plain anchors by itself, but not under a full-screen layer.
  if (section && path === pathname) {
    return (
      <a
        href={`#${section}`}
        onClick={(event) => {
          if (isPageLocked()) {
            event.preventDefault();
            event.stopPropagation();
            scrollToSection(section);
          }
          onFollow?.();
        }}
        {...props}
      />
    );
  }

  return (
    <Link
      href={href}
      onNavigate={(event) => {
        event.preventDefault();
        onFollow?.();
        go(href);
      }}
      {...props}
    />
  );
}
