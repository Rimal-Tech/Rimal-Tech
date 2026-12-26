"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import { designUrl, isBar, thumbnail } from "@/lib/designs";
import type { DesignSection } from "@/lib/site";

// The shape of the screen a section's designs are shown on, and how wide that
// screen is to the design. Whole pages keep their desktop look on phones, and
// small pieces keep their real size.
const screens: Record<DesignSection, string> = {
  hero: "aspect-[16/10] [--width:1280px]",
  navbar:
    "aspect-[390/560] [--width:390px] sm:aspect-[1280/480] sm:[--width:1280px]",
  footer:
    "aspect-[390/850] [--width:390px] sm:aspect-[1280/580] sm:[--width:1280px]",
  buttons: "h-80 [--width:100cqw]",
  links: "h-84 [--width:100cqw]",
  cards: "h-144 [--width:100cqw]",
  animations: "h-104 [--width:100cqw]",
  forms: "h-160 [--width:100cqw]",
};

// A design running at the size of a real screen, scaled to the width it's
// given. It has no access to this page. Unless it's `live` it can only be
// watched. The picture stands in until the design has loaded.
export function DesignFrame({
  section,
  id,
  name,
  live = false,
  className = screens[section],
}: {
  section: DesignSection;
  id: string;
  name: string;
  live?: boolean;
  className?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  // A frame in the page as it arrives could load before React listens for it,
  // and would then stay hidden.
  const listening = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  return (
    <div
      className={`@container-[size] relative overflow-hidden ${loaded ? "bg-white" : "bg-raised"} ${className}`}
    >
      <Image
        {...thumbnail(section, id)}
        alt=""
        unoptimized
        className={`size-full object-cover object-top ${isBar(section) ? "max-sm:hidden" : ""}`}
      />
      {/* The keyboard passes a live frame by, because opening the design is
          quicker than stepping through every link of every one. */}
      <iframe
        src={listening ? designUrl(section, id) : undefined}
        title={name}
        loading="lazy"
        sandbox="allow-scripts allow-forms"
        scrolling="no"
        tabIndex={-1}
        aria-hidden={!live}
        onLoad={() => listening && setLoaded(true)}
        className={`absolute top-0 left-0 h-[calc(100cqh/var(--scale))] w-(--width) origin-top-left scale-(--scale) border-0 transition-opacity duration-500 [--scale:tan(atan2(100cqw,var(--width)))] ${live ? "" : "pointer-events-none"} ${loaded ? "" : "opacity-0"}`}
      />
    </div>
  );
}

// The top of a browser window, in the site's own look.
export function BrowserBar({ name }: { name: string }) {
  return (
    <div
      aria-hidden="true"
      dir="ltr"
      className="flex h-9 items-center gap-1.5 border-b border-line bg-raised px-4"
    >
      <span className="size-2.5 rounded-full bg-foreground/20" />
      <span className="size-2.5 rounded-full bg-foreground/20" />
      <span className="size-2.5 rounded-full bg-foreground/20" />
      <span className="mx-auto w-2/5 truncate rounded-md bg-foreground/7 px-3 py-0.5 text-center text-xs text-muted">
        {name}
      </span>
      <span className="w-10" />
    </div>
  );
}
