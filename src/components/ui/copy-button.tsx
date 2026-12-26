"use client";

import { Check, Copy, type LucideIcon, TriangleAlert } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

export type CopyState = "copy" | "copied" | "failed";
type Text = string | Promise<string>;

async function write(text: Text) {
  // Safari only allows copying in the moment of the click, so it's given the
  // promise instead of waiting for the text.
  if (
    typeof text !== "string" &&
    typeof ClipboardItem !== "undefined" &&
    navigator.clipboard.write
  ) {
    const blob = text.then(
      (value) => new Blob([value], { type: "text/plain" }),
    );
    await navigator.clipboard.write([
      new ClipboardItem({ "text/plain": blob }),
    ]);
  } else {
    await navigator.clipboard.writeText(await text);
  }
}

// Copies, and says for two seconds how it went.
export function useCopy() {
  const [state, setState] = useState<CopyState>("copy");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy(text: Text) {
    clearTimeout(timer.current);
    try {
      await write(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    timer.current = setTimeout(() => setState("copy"), 2000);
  }

  return { state, copy };
}

const looks = {
  solid: "bg-foreground text-background px-5",
  outline: "border border-line px-4 hover:border-sand",
};

export function CopyButton({
  text,
  label,
  icon: Icon = Copy,
  look = "solid",
  className = "",
}: {
  text: () => Text;
  label: string;
  icon?: LucideIcon;
  look?: keyof typeof looks;
  className?: string;
}) {
  const t = useTranslations("Designs.actions");
  const { state, copy } = useCopy();
  const Shown = { copy: Icon, copied: Check, failed: TriangleAlert }[state];
  const message = state === "copy" ? label : t(state);

  return (
    <>
      <button
        type="button"
        onClick={() => copy(text())}
        className={`flex h-11 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full text-sm font-semibold whitespace-nowrap transition-colors duration-300 ${looks[look]} ${className}`}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={state}
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -18, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="flex items-center gap-2"
          >
            <Shown className="size-4" />
            {message}
          </motion.span>
        </AnimatePresence>
      </button>
      <span role="status" className="sr-only">
        {state !== "copy" && message}
      </span>
    </>
  );
}
