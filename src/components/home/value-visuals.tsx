import { GitFork, GitPullRequest, MousePointer2, Star } from "lucide-react";
import { LogoMark } from "@/components/ui/logo";

const stage = "relative grid h-52 place-items-center transform-3d";
const tile =
  "glass grid place-items-center rounded-2xl text-gold-text shadow-(--shadow)";

// Ripples spreading from the mark.
export function VisionVisual() {
  return (
    <div aria-hidden="true" className={stage}>
      {[0, 1, 2].map((ring) => (
        <span
          key={ring}
          style={{ animationDelay: `${ring * -1.4}s` }}
          className="absolute size-48 animate-[ripple-out_4.2s_linear_infinite] rounded-full border border-sand"
        />
      ))}
      <span className={`${tile} size-24 translate-z-[60px] rounded-3xl`}>
        <LogoMark className="h-12" />
      </span>
    </div>
  );
}

// A branch leaving the main line and coming back.
export function OpenVisual() {
  return (
    <div aria-hidden="true" className={stage}>
      <svg
        viewBox="0 0 240 160"
        fill="none"
        strokeWidth="2.5"
        className="absolute w-full max-w-64 translate-z-[20px]"
      >
        <path d="M10 118H230" className="stroke-foreground/25" />
        <path
          d="M40 118C78 118 66 44 112 44H140C184 44 172 118 208 118"
          pathLength="1"
          strokeDasharray="1"
          className="animate-[draw_4s_ease-in-out_infinite_alternate] stroke-sand"
        />
        {[40, 124, 208].map((x) => (
          <circle key={x} cx={x} cy="118" r="6" className="fill-foreground" />
        ))}
      </svg>
      <span className={`${tile} absolute top-6 size-16 translate-z-[70px]`}>
        <GitPullRequest className="size-7" />
      </span>
      <span
        className={`${tile} absolute start-4 top-4 size-11 translate-z-[40px]`}
      >
        <GitFork className="size-5" />
      </span>
      <span
        className={`${tile} absolute end-4 top-14 size-11 translate-z-[50px]`}
      >
        <Star className="size-5" />
      </span>
    </div>
  );
}

// A pointer pressing a button.
export function LiveVisual() {
  return (
    <div aria-hidden="true" className={stage}>
      <span className="absolute h-36 w-52 translate-z-[10px] rounded-2xl border border-line bg-foreground/4" />
      <span className="absolute h-2 w-24 -translate-y-9 translate-z-[25px] rounded-full bg-foreground/40" />
      <span className="absolute h-2 w-32 -translate-y-4 translate-z-[25px] rounded-full bg-foreground/15" />
      <span className="absolute h-11 w-32 translate-y-7 translate-z-[60px] rounded-full bg-linear-to-b from-[#f0d488] to-sand shadow-[0_12px_36px_-8px_rgb(201_160_58/0.7)]" />
      <span className="absolute size-16 translate-x-10 translate-y-9 translate-z-[65px] animate-[ripple-out_2.4s_ease-out_infinite] rounded-full border-2 border-foreground/70" />
      {/* Floating moves the arrow itself, so its depth sits on a wrapper. */}
      <span className="absolute translate-x-13 translate-y-13 translate-z-[95px]">
        <MousePointer2 className="size-9 animate-[float_2.4s_ease-in-out_infinite] fill-foreground stroke-background" />
      </span>
    </div>
  );
}

// Letters from different scripts, orbiting at different depths.
export function LanguagesVisual() {
  const letters = [
    { text: "ض", place: "size-20 text-4xl translate-z-[85px]" },
    {
      text: "R",
      place:
        "size-14 text-2xl -translate-x-20 -translate-y-12 translate-z-[45px]",
    },
    {
      text: "あ",
      place:
        "size-12 text-xl translate-x-20 -translate-y-14 translate-z-[30px]",
    },
    {
      text: "Я",
      place: "size-12 text-xl translate-x-22 translate-y-11 translate-z-[55px]",
    },
    {
      text: "ñ",
      place:
        "size-11 text-xl -translate-x-22 translate-y-12 translate-z-[25px]",
    },
  ];

  return (
    <div aria-hidden="true" className={stage}>
      {letters.map(({ text, place }) => (
        <span key={text} className={`${tile} absolute font-semibold ${place}`}>
          {text}
        </span>
      ))}
    </div>
  );
}
