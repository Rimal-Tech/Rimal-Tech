"use client";

import { useServerInsertedHTML } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { applySavedTheme } from "@/lib/theme";

export function ThemeScript() {
  const inserted = useRef(false);

  // On a full page load, set the theme before the first paint.
  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return (
      <script
        dangerouslySetInnerHTML={{
          __html: `(${applySavedTheme.toString()})()`,
        }}
      />
    );
  });

  // Switching language replaces <html>, which resets the theme.
  useLayoutEffect(applySavedTheme, []);

  return null;
}
