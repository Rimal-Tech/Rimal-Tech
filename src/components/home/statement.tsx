"use client";

import { Fragment, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { queries } from "@/lib/media";

// Lights up word by word as the page scrolls.
export function Statement({ text }: { text: string }) {
  const root = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      if (matchMedia(queries.reducedMotion).matches) return;
      gsap.fromTo(
        "[data-lit]",
        { opacity: 0 },
        {
          opacity: 1,
          stagger: 0.4,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top 78%",
            end: "bottom 48%",
            scrub: 0.4,
          },
        },
      );
    },
    { scope: root },
  );

  return (
    <p
      ref={root}
      className="max-w-[62rem] text-[clamp(1.75rem,3.9vw,3.4rem)] leading-[1.55] font-semibold ltr:leading-[1.25] ltr:tracking-[-0.03em]"
    >
      {text.split(" ").map((word, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          {/* The dim word stays underneath, so only the light moves. */}
          <span className="relative inline-block">
            <span className="opacity-20">{word}</span>
            <span data-lit aria-hidden="true" className="absolute inset-0">
              {word}
            </span>
          </span>
        </Fragment>
      ))}
    </p>
  );
}
