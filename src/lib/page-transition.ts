// Switching language can replace the whole document tree, so the state of the
// curtain lives outside React.
let arriving = false;
let close: (() => Promise<void>) | null = null;

export function registerCurtain(handler: (() => Promise<void>) | null) {
  close = handler;
}

export function isArriving() {
  return arriving;
}

export function finishArriving() {
  arriving = false;
}

export async function transitionTo(navigate: () => void) {
  await close?.();
  arriving = true;
  navigate();
}
