import type { ReactNode } from "react";
import { LogoMark } from "@/components/ui/logo";
import type { GallerySection } from "@/lib/site";

const bar = "block rounded-full";
const strong = `${bar} h-2 bg-foreground/85`;
const soft = `${bar} h-1.5 bg-foreground/25`;

// Still drawings of each section, for the menu and the gallery wall.
const thumbnails: Record<GallerySection, ReactNode> = {
  hero: (
    <div className="flex w-full flex-col items-center gap-2.5">
      <LogoMark className="mb-1 h-9" />
      <span className={`${strong} w-4/5`} />
      <span className={`${strong} w-3/5`} />
      <span className={`${soft} w-2/3`} />
      <span className="mt-1.5 h-5 w-16 rounded-full bg-sand" />
    </div>
  ),
  navbar: (
    <div className="flex w-full items-center gap-2.5 rounded-full border border-line bg-glass px-3 py-2.5">
      <span className="size-4 rounded-full bg-sand" />
      <span className={`${strong} ms-auto w-7`} />
      <span className={`${soft} w-7`} />
      <span className={`${soft} w-7`} />
      <span className="h-4 w-8 rounded-full bg-foreground/85" />
    </div>
  ),
  buttons: (
    <div className="flex flex-col items-center gap-3">
      <span className="h-8 w-28 rounded-full bg-linear-to-b from-[#f0d488] to-sand" />
      <span className="h-8 w-28 rounded-full border border-foreground/40" />
      <span className="h-8 w-28 rounded-lg bg-foreground/15" />
    </div>
  ),
  links: (
    <div className="space-y-4">
      {["w-28", "w-20", "w-24"].map((width, index) => (
        <span key={width} className="block space-y-1.5">
          <span className={`${strong} ${width}`} />
          {index === 0 && <span className="block h-0.5 w-28 bg-sand" />}
        </span>
      ))}
    </div>
  ),
  cards: (
    <div className="flex gap-3">
      {["bg-sand", "bg-foreground/20"].map((color, index) => (
        <div
          key={color}
          className={`w-20 rounded-xl border border-line bg-glass p-2 ${index ? "mt-4" : ""}`}
        >
          <span className={`block h-14 rounded-lg ${color}`} />
          <span className={`${strong} mt-2.5`} />
          <span className={`${soft} mt-1.5 w-2/3`} />
        </div>
      ))}
    </div>
  ),
  animations: (
    <div className="flex items-end gap-1.5">
      {[18, 30, 48, 66, 54, 36, 22, 14].map((height) => (
        <span
          key={height}
          style={{ height }}
          className="w-3 rounded-full bg-linear-to-t from-sand/20 to-sand"
        />
      ))}
    </div>
  ),
  forms: (
    <div className="w-full max-w-44 space-y-2.5">
      <span className={`${soft} w-12`} />
      <span className="block h-8 rounded-lg border border-sand/70 bg-glass" />
      <span className="block h-8 rounded-lg border border-line bg-glass" />
      <span className="block h-8 rounded-lg bg-sand" />
    </div>
  ),
  footer: (
    <div className="mt-auto w-full rounded-t-xl border border-b-0 border-line bg-glass p-4">
      <div className="grid grid-cols-3 gap-3">
        {[0, 1, 2].map((column) => (
          <span key={column} className="space-y-2">
            <span className={`${bar} h-1.5 w-2/3 bg-sand`} />
            <span className={soft} />
            <span className={`${soft} w-3/4`} />
          </span>
        ))}
      </div>
    </div>
  ),
  palettes: (
    <div className="flex h-28 w-full max-w-52 items-end gap-1.5">
      {[
        ["#2f63d8", "70%"],
        ["#2f8f5b", "85%"],
        ["#c9a03a", "100%"],
        ["#e0702c", "85%"],
        ["#d6458f", "70%"],
      ].map(([background, height]) => (
        <span
          key={background}
          style={{ background, height }}
          className="flex-1 rounded-xl"
        />
      ))}
    </div>
  ),
};

export function SectionThumbnail({
  section,
  className = "",
}: {
  section: GallerySection;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center overflow-hidden ${className}`}
    >
      {thumbnails[section]}
    </div>
  );
}
