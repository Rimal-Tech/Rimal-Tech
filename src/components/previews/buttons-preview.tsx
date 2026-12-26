"use client";

import { Check, LoaderCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { type PointerEvent, useEffect, useState } from "react";

type Status = "save" | "saving" | "saved";
const next: Record<Status, [Status, number] | null> = {
  save: null,
  saving: ["saved", 1300],
  saved: ["save", 1800],
};

// The fill grows from the point where the pointer came in.
function markEntry(event: PointerEvent<HTMLButtonElement>) {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty(
    "--fx",
    `${event.clientX - box.left}px`,
  );
  event.currentTarget.style.setProperty("--fy", `${event.clientY - box.top}px`);
}

export function ButtonsPreview() {
  const t = useTranslations("Previews.buttons");
  const [status, setStatus] = useState<Status>("save");

  useEffect(() => {
    const step = next[status];
    if (!step) return;
    const timer = setTimeout(() => setStatus(step[0]), step[1]);
    return () => clearTimeout(timer);
  }, [status]);

  const button = "h-11 w-40 rounded-full text-sm font-semibold";

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 p-5">
      <button
        type="button"
        className={`${button} shine bg-linear-to-b from-[#f0d488] to-sand text-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.6)]`}
      >
        {t("shine")}
      </button>
      <button
        type="button"
        onPointerEnter={markEntry}
        className={`${button} group/fill relative overflow-hidden border border-foreground/30`}
      >
        <span className="absolute top-(--fy) left-(--fx) size-96 -translate-1/2 scale-0 rounded-full bg-foreground transition-transform duration-600 ease-out-expo group-hover/fill:scale-100" />
        <span className="relative transition-colors duration-300 group-hover/fill:text-background">
          {t("fill")}
        </span>
      </button>
      <button
        type="button"
        aria-live="polite"
        disabled={status !== "save"}
        onClick={() => setStatus("saving")}
        className={`${button} overflow-hidden transition-colors duration-500 ${status === "saved" ? "bg-[#2f9e76] text-white" : "bg-foreground/12"}`}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={status}
            initial={{ y: 22, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -22, opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="flex items-center justify-center gap-2"
          >
            {status === "saving" && (
              <LoaderCircle className="size-4 animate-spin" />
            )}
            {status === "saved" && <Check className="size-4" />}
            {t(status)}
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}
