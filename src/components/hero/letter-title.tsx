"use client";

import { stagger, useAnimate } from "motion/react";
import { Fragment, useEffect } from "react";
import { queries } from "@/lib/media";
import { useIntroDone } from "@/lib/signal";

const letterTime = 0.055;

// Distance from the start of the word to the end of each of its letters.
function letterEdges(word: HTMLElement, rtl: boolean) {
  const text = word.firstChild as Text;
  const box = word.getBoundingClientRect();
  const range = document.createRange();
  const edges: number[] = [];

  for (let i = 0; i < text.length; i++) {
    range.setStart(text, i);
    range.setEnd(text, i + 1);
    const letter = range.getBoundingClientRect();
    const edge = rtl ? box.right - letter.left : letter.right - box.left;
    // Vowel marks sit on their letter and take no width of their own.
    if (letter.width > 0.5) edges.push(edge);
  }
  return [...edges.slice(0, -1), box.width];
}

// Uncovers the title one letter at a time. Splitting Arabic into an element
// per letter would break the joins between letters, so each word stays whole
// and a soft-edged mask steps across it instead.
export function LetterTitle({ lines }: { lines: string[] }) {
  const [scope, animate] = useAnimate<HTMLHeadingElement>();
  const introDone = useIntroDone();

  useEffect(() => {
    const words = [
      ...scope.current.querySelectorAll<HTMLElement>("[data-word]"),
    ];
    if (!introDone) return;
    if (matchMedia(queries.reducedMotion).matches) {
      words.forEach((word) => (word.style.opacity = "1"));
      return;
    }

    const rtl = getComputedStyle(scope.current).direction === "rtl";
    let delay = 0.35;

    words.forEach((word) => {
      const edges = letterEdges(word, rtl);
      const soft = 28;
      const steps = [0, ...edges.slice(0, -1), edges[edges.length - 1] + soft];
      const duration = edges.length * letterTime;
      const mask = `linear-gradient(to ${rtl ? "left" : "right"}, #000 calc(var(--shown) - ${soft}px), transparent var(--shown))`;
      word.style.setProperty("--shown", "0px");
      word.style.maskImage = mask;

      animate(
        word,
        { "--shown": steps.map((step) => `${step}px`) },
        { duration, delay, ease: "easeOut" },
      ).then(() => (word.style.maskImage = "none"));
      animate(
        word,
        {
          opacity: [0, 1],
          y: ["0.28em", "0em"],
        },
        { duration: duration + 0.5, delay, ease: [0.16, 1, 0.3, 1] },
      );
      // Run by the browser itself, so no empty blur is left to soften the text.
      word.animate([{ filter: "blur(12px)" }, { filter: "none" }], {
        duration: (duration + 0.5) * 1000,
        delay: delay * 1000,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        fill: "backwards",
      });
      delay += duration * 0.85;
    });

    // Then a highlight passes over the gold, word by word.
    animate(
      words,
      { backgroundPosition: ["120% 0, 0 0", "-40% 0, 0 0"] },
      {
        duration: 1.6,
        delay: stagger(0.16, { startDelay: delay + 0.4 }),
        repeat: Infinity,
        repeatDelay: 6,
        ease: "easeInOut",
      },
    );
  }, [animate, introDone, scope]);

  return (
    <h1
      ref={scope}
      className="text-[clamp(1.7rem,9.4vw,3rem)] ltr:max-md:text-[clamp(1.5rem,8.4vw,3rem)] md:text-[clamp(2.75rem,min(6.3vw,8.8svh),5rem)] leading-[1.3] font-bold ltr:leading-[1.08] ltr:tracking-[-0.045em]"
    >
      {lines.map((line) => (
        <span key={line} className="block">
          {line.split(" ").map((word, index) => (
            <Fragment key={word + index}>
              {index > 0 && " "}
              {/* The padding keeps tails and dots inside the painted area. */}
              <span
                data-word
                className="text-gold -mx-[0.06em] -my-[0.2em] inline-block px-[0.06em] py-[0.2em] opacity-0"
              >
                {word}
              </span>
            </Fragment>
          ))}
        </span>
      ))}
    </h1>
  );
}
