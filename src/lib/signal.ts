import { useSyncExternalStore } from "react";

// A one-way switch shared between components that don't know each other.
function createSignal() {
  let fired = false;
  const listeners = new Set<() => void>();

  return {
    fire() {
      if (fired) return;
      fired = true;
      listeners.forEach((listener) => listener());
    },
    get: () => fired,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

// The hero scene has drawn its first frame, or won't be drawn at all.
export const sceneReady = createSignal();

// The loading screen has left. It stays fired for the rest of the visit.
export const introDone = createSignal();

export function useIntroDone() {
  return useSyncExternalStore(introDone.subscribe, introDone.get, () => false);
}
