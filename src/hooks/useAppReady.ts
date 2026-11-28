import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  window.addEventListener("app:ready", callback);
  return () => window.removeEventListener("app:ready", callback);
}

/** True once the Loader has finished (or been skipped for reduced motion). */
export function useAppReady() {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.ready === "true",
    () => false,
  );
}