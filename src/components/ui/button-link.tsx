import type { ComponentProps } from "react";

const variants = {
  gold: "shine bg-linear-to-b from-[#f0d488] to-sand text-ink shadow-[0_12px_40px_-10px_rgb(201_160_58/0.6),inset_0_1px_0_rgb(255_255_255/0.6)]",
  glass: "glass hover:bg-foreground/10 transition-colors duration-300",
};

export function ButtonLink({
  variant = "gold",
  className = "",
  ...props
}: ComponentProps<"a"> & { variant?: keyof typeof variants }) {
  return (
    <a
      className={`inline-flex h-13 items-center justify-center gap-2.5 rounded-full px-7 font-semibold whitespace-nowrap ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
