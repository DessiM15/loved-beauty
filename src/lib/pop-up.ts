"use client";

import { useSyncExternalStore } from "react";
import { popUp } from "@/content/site";

const ENDS = popUp.endsAt ? Date.parse(popUp.endsAt) : Infinity;
export const POP_UP_DISMISSED_KEY = "lb_popup_event_dismissed";

// Checks again every 30 seconds, so a page left open drops the pop-up right at the end time.
const subscribe = (notify: () => void) => {
  const id = setInterval(notify, 30_000);
  return () => clearInterval(id);
};

/** True in the browser while the pop-up is on. Always false on the server, so the first render never disagrees. */
export function usePopUpOn() {
  return useSyncExternalStore(subscribe, () => Date.now() < ENDS, () => false);
}

/** True when this shopper has not closed the current pop-up announcement yet. */
export function popUpModalPending() {
  try {
    return localStorage.getItem(POP_UP_DISMISSED_KEY) !== popUp.id;
  } catch {
    return false;
  }
}
