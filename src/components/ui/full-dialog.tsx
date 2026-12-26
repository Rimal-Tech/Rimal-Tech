"use client";

import { X } from "lucide-react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { type ReactNode, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { usePageLock } from "@/lib/scroll";

// A layer over the whole screen. A modal dialog keeps the focus inside and
// gives it back on closing. `children` start with the rest of the top bar.
export function FullDialog({
  label,
  bar,
  onClose,
  children,
}: {
  label: string;
  bar: ReactNode;
  onClose: () => void;
  children: ReactNode;
}) {
  const t = useTranslations("Designs.actions");
  const dialog = useRef<HTMLDialogElement>(null);

  usePageLock(true);

  useEffect(() => {
    const element = dialog.current;
    const before = document.activeElement as HTMLElement | null;
    element?.showModal();
    return () => {
      element?.close();
      before?.focus({ preventScroll: true });
    };
  }, []);

  return createPortal(
    <motion.dialog
      ref={dialog}
      aria-label={label}
      data-lenis-prevent
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      // A second Escape in a row closes it without asking.
      onClose={(event) => !event.currentTarget.open && onClose()}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none flex-col bg-background text-foreground open:flex"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-line px-3 py-2.5 md:px-5">
        <button
          type="button"
          onClick={onClose}
          aria-label={t("close")}
          title={t("close")}
          className="grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-300 hover:bg-foreground/10"
        >
          <X className="size-5" />
        </button>
        {bar}
      </div>
      {children}
    </motion.dialog>,
    document.body,
  );
}
