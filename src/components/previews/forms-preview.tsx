"use client";

import { Check, Send } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { LogoMark } from "@/components/ui/logo";
import { type FormEvent, useEffect, useId, useState } from "react";

// A demonstration only: nothing typed here leaves the page.
export function FormsPreview() {
  const t = useTranslations("Previews.forms");
  const id = useId();
  const [name, setName] = useState("");
  const [updates, setUpdates] = useState(true);
  const [greeted, setGreeted] = useState(false);

  const initial = [...name.trim()][0]?.toUpperCase() ?? "";

  useEffect(() => {
    if (!greeted) return;
    const timer = setTimeout(() => {
      setGreeted(false);
      setName("");
    }, 2600);
    return () => clearTimeout(timer);
  }, [greeted]);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (name.trim()) setGreeted(true);
    else document.getElementById(`${id}-name`)?.focus();
  }

  return (
    <div className="grid h-full min-h-72 place-items-center p-6 lg:p-7">
      <AnimatePresence mode="wait" initial={false}>
        {greeted ? (
          <motion.div
            key="greeting"
            role="status"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="flex max-w-full flex-col items-center gap-5 text-center"
          >
            <span className="grid size-18 place-items-center rounded-full bg-sand text-ink shadow-[0_0_60px_rgb(201_160_58/0.5)]">
              <Check className="size-8" strokeWidth={2.5} />
            </span>
            <p className="max-w-full truncate text-2xl font-semibold">
              {t("greeting", { name: name.trim() })}
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            autoComplete="off"
            onSubmit={onSubmit}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full space-y-5"
          >
            {/* The avatar takes the first letter as soon as it is typed. */}
            <div
              aria-hidden="true"
              className="relative mx-auto grid size-28 place-items-center"
            >
              <span className="absolute inset-0 animate-spin rounded-full bg-[conic-gradient(var(--color-sand),transparent_40%,transparent_60%,var(--color-sand))] [animation-duration:6s]" />
              <span className="absolute inset-0.5 rounded-full bg-raised" />
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={initial}
                  initial={{ opacity: 0, scale: 0.4, rotate: -20 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.4, rotate: 20 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  className="relative text-5xl leading-none font-semibold text-gold-text"
                >
                  {initial || <LogoMark className="h-12" />}
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="relative">
              <input
                id={`${id}-name`}
                value={name}
                maxLength={24}
                placeholder=" "
                onChange={(event) => setName(event.target.value)}
                className="peer h-15 w-full rounded-2xl border border-line bg-background/50 px-4 pt-5 transition-colors duration-300 outline-none focus:border-sand"
              />
              <label
                htmlFor={`${id}-name`}
                className="pointer-events-none absolute start-4 top-2 text-xs text-gold-text transition-all duration-300 ease-out-expo peer-placeholder-shown:top-4.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-muted peer-focus:top-2 peer-focus:text-xs peer-focus:text-gold-text"
              >
                {t("name")}
              </label>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={updates}
              onClick={() => setUpdates(!updates)}
              className="flex w-full items-center justify-between gap-3 rounded-lg text-start"
            >
              {t("updates")}
              <span
                className={`flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors duration-300 ${updates ? "justify-end bg-sand" : "bg-foreground/20"}`}
              >
                <motion.span
                  layout
                  transition={{ type: "spring", stiffness: 520, damping: 32 }}
                  className="size-5 rounded-full bg-white shadow"
                />
              </span>
            </button>
            <button
              type="submit"
              className="shine flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-foreground font-semibold text-background"
            >
              {t("submit")}
              <Send className="size-4 rtl:-scale-x-100" />
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
