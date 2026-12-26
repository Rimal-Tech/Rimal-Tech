"use client";

import { motion } from "motion/react";
import { type ReactNode, useId } from "react";

export type Choice<T extends string> = T | "all";

// One row of choices. On phones it scrolls sideways instead of wrapping.
export function Filter<T extends string>({
  label,
  options,
  value,
  onChange,
  className = "",
}: {
  label: string;
  options: { value: Choice<T>; label: string; dot?: string }[];
  value: Choice<T>;
  onChange: (value: Choice<T>) => void;
  className?: string;
}) {
  const id = useId();

  return (
    <div
      role="group"
      aria-label={label}
      className={`scroll-row -mx-3 flex gap-1.5 px-3 lg:mx-0 lg:flex-wrap lg:px-0 ${className}`}
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`relative flex h-11 shrink-0 items-center gap-2 rounded-full border px-3.5 text-[0.95rem] whitespace-nowrap transition-colors duration-300 ${
              active
                ? "border-transparent font-medium text-ink"
                : "border-line text-muted hover:text-foreground"
            }`}
          >
            {active && (
              <motion.span
                layoutId={id}
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute -inset-px rounded-full bg-sand"
              />
            )}
            {option.dot && (
              <span
                style={{ background: option.dot }}
                className="relative size-3.5 rounded-full border border-white/50"
              />
            )}
            <span className="relative">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// Stays in reach under the navbar on screens with room for it.
export function FilterBar({
  children,
  count,
}: {
  children: ReactNode;
  count: string;
}) {
  return (
    <div className="z-20 rounded-[1.75rem] border border-line bg-background/90 p-3 shadow-(--shadow) backdrop-blur-xl xl:[@media(min-height:45rem)]:sticky xl:[@media(min-height:45rem)]:top-20">
      <div className="flex flex-col gap-2.5 xl:flex-row xl:flex-wrap xl:items-center xl:gap-x-4">
        {children}
        <p
          role="status"
          className="px-1.5 text-sm text-muted xl:ms-auto xl:px-0"
        >
          {count}
        </p>
      </div>
    </div>
  );
}

export function NoResults({
  text,
  action,
  onReset,
}: {
  text: string;
  action: string;
  onReset: () => void;
}) {
  return (
    <div className="py-24 text-center">
      <p className="text-lg text-muted">{text}</p>
      <button
        type="button"
        onClick={onReset}
        className="glass mt-6 h-12 rounded-full px-6 font-semibold"
      >
        {action}
      </button>
    </div>
  );
}
