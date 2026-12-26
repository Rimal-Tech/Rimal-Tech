import Image from "next/image";
import { type Design, designs, thumbnail } from "@/lib/designs";

// Whole pages, with a small piece after every two.
const pictures = (designs.hero as Design[]).flatMap(({ id }, index) => {
  const page = thumbnail("hero", id);
  if (index % 2 === 0) return [page];
  const section = index % 4 === 1 ? "cards" : "forms";
  return [page, thumbnail(section, designs[section][index >> 1].id)];
});

const columns = [
  { duration: "44s" },
  { duration: "52s", reverse: true },
  { duration: "48s" },
].map((column, index, all) => ({
  ...column,
  shown: pictures.filter((_, place) => place % all.length === index),
}));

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
        {columns.map(({ shown, duration, reverse }, index) => (
          <div
            key={index}
            style={{
              animationDuration: duration,
              animationDirection: reverse ? "reverse" : "normal",
            }}
            className="h-max animate-[wall-up_linear_infinite]"
          >
            {[...shown, ...shown].map((picture, position) => (
              <Image
                key={position}
                {...picture}
                alt=""
                unoptimized
                className="mb-4 h-auto w-full rounded-xl border border-line"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
