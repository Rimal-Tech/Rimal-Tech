import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

// Dark is the site's own look, so only a visitor's saved choice overrides it.
// This function is also sent to the browser as text (see ThemeScript), so it
// must not use anything from outside its own body.
export function applySavedTheme() {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem("theme");
  } catch {
    // Storage can be blocked. Keep the default.
  }
  document.documentElement.dataset.theme = saved === "light" ? "light" : "dark";
}

export function toggleTheme() {
  const root = document.documentElement;
  const theme: Theme = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // The theme still applies to this visit.
  }
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

export function useTheme() {
  return useSyncExternalStore<Theme>(
    subscribe,
    () =>
      document.documentElement.dataset.theme === "light" ? "light" : "dark",
    () => "dark",
  );
}
