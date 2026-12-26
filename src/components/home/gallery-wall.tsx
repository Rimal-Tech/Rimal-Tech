import { SectionThumbnail } from "@/components/previews/section-thumbnail";
import { gallerySections, type GallerySection } from "@/lib/site";

const columns: {
  sections: GallerySection[];
  duration: string;
  reverse?: boolean;
}[] = [
  { sections: ["hero", "buttons", "forms", "links"], duration: "34s" },
  {
    sections: ["cards", "navbar", "animations", "footer"],
    duration: "42s",
    reverse: true,
  },
  { sections: ["forms", "hero", "links", "cards"], duration: "38s" },
];

// A leaning wall of designs that never stops moving.
export function GalleryWall() {
  return (
    <div
      aria-hidden="true"
      className="h-full overflow-hidden mask-[radial-gradient(51%_58%_at_50%_50%,#000_45%,transparent)] perspective-[1400px]"
    >
      <div
        dir="ltr"
        className="-mx-10 grid h-full grid-cols-3 gap-4 [transform:rotateX(24deg)_rotateY(-14deg)_rotateZ(7deg)_scale(1.18)]"
      >
        {columns.map(({ sections, duration, reverse }, index) => (
          <div
            key={index}
            style={{
              animationDuration: duration,
              animationDirection: reverse ? "reverse" : "normal",
            }}
            className="h-max animate-[wall-up_linear_infinite]"
          >
            {[...sections, ...sections].map((section, position) => {
              const tint = gallerySections.indexOf(section) % 3 === 0;
              return (
                <SectionThumbnail
                  key={position}
                  section={section}
                  className={`mb-4 h-52 rounded-2xl border border-line px-5 ${
                    tint
                      ? "bg-[radial-gradient(circle_at_30%_0%,var(--glow),transparent_75%),var(--raised)]"
                      : "bg-raised"
                  }`}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
