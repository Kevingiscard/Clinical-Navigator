import { useSyncExternalStore } from "react";

const subscribe = (cb: () => void) => {
  const evts = ["popstate", "pushState", "replaceState"];
  evts.forEach(e => window.addEventListener(e, cb));
  return () => evts.forEach(e => window.removeEventListener(e, cb));
};
const snap = () => /^\/en(\/|$)/.test(window.location.pathname);
export function useIsEnglish(): boolean { return useSyncExternalStore(subscribe, snap, () => false); }
