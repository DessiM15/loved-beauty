"use client";

import { useSyncExternalStore } from "react";
import { popUp } from "@/content/site";

const ENDS = Date.parse(popUp.endsAt);

// Checks again every 30 seconds, so a page left open drops the pop-up right at the end time.
const subscribe = (notify: () => void) => {
  const id = setInterval(notify, 30_000);
  return () => clearInterval(id);
};

/** True in the browser until the pop-up ends. Always false on the server, so the first render never disagrees. */
export function usePopUpOn() {
  return useSyncExternalStore(subscribe, () => Date.now() < ENDS, () => false);
}
