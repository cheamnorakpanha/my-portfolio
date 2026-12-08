import { useSyncExternalStore } from "react";

/** Open state of the full-screen chapter menu, shared by the navbar button and the overlay. */
let open = false;
/** Where the opening click happened, so the overlay can grow out of the button. */
let origin = { x: 0, y: 0 };
const listeners = new Set<() => void>();

export function setChapterMenuOpen(next: boolean, from?: { x: number; y: number }) {
  if (from) origin = from;
  if (next === open) return;
  open = next;
  for (const listener of listeners) listener();
}

export const getChapterMenuOrigin = () => origin;

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const useChapterMenuOpen = () =>
  useSyncExternalStore(
    subscribe,
    () => open,
    () => false,
  );
