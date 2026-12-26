import { useSyncExternalStore } from "react";

export const queries = {
  finePointer: "(hover: hover) and (pointer: fine)",
  reducedMotion: "(prefers-reduced-motion: reduce)",
  // Same as the `pinned` variant in globals.css.
  pinned:
    "(min-width: 64rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)",
  wide: "(min-width: 64rem)",
};

export function useMedia(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const media = matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => matchMedia(query).matches,
    () => false,
  );
}
