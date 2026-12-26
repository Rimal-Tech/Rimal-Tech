import { useSyncExternalStore } from "react";

// What is open on a page can live in its address, after the #. That way it can
// be shared, found by the search, and closed with the back button.

// Whether closing means going back to the entry before.
let pushed = false;

function subscribe(onChange: () => void) {
  function onBack() {
    pushed = false;
    onChange();
  }
  addEventListener("hashchange", onChange);
  addEventListener("popstate", onBack);
  return () => {
    removeEventListener("hashchange", onChange);
    removeEventListener("popstate", onBack);
  };
}

export function useHash() {
  return useSyncExternalStore(
    subscribe,
    () => decodeURIComponent(location.hash.slice(1)),
    () => "",
  );
}

export function openHash(id: string) {
  // Moving on to the next one isn't another step back.
  if (location.hash) history.replaceState(null, "", `#${id}`);
  else {
    history.pushState(null, "", `#${id}`);
    pushed = true;
  }
  dispatchEvent(new Event("hashchange"));
}

export function closeHash() {
  if (pushed) history.back();
  else {
    history.replaceState(null, "", location.pathname);
    dispatchEvent(new Event("hashchange"));
  }
}
