"use client";

import Link from "next/link";
import { useState } from "react";
import { popUp } from "@/content/site";
import { usePopUpOn } from "@/lib/pop-up";
import { PauseIcon, PlayIcon } from "@/components/ui/icons";

/**
 * A scrolling strip above the announcement bar while the in-person pop-up is on.
 * It moves on its own, so it has a pause button and holds still on hover or focus
 * (WCAG 2.2.2), and stays still for anyone whose device asks for reduced motion.
 * Screen readers get the details once, as plain text, not the repeating loop.
 */
export function PopUpMarquee() {
  const on = usePopUpOn();
  const [paused, setPaused] = useState(false);
  if (!on) return null;

  const run = (
    <span className="flex shrink-0 items-center">
      {popUp.marquee.map((item, i) => (
        <span key={i} className="flex items-center">
          <span className="px-5 md:px-7">{item}</span>
          <span className="text-pink" aria-hidden="true">
            ♥︎
          </span>
        </span>
      ))}
    </span>
  );

  return (
    <div className="lb-marquee relative z-40 bg-ink text-ivory" data-paused={paused || undefined}>
      <Link
        href="/#pop-up"
        className="block h-10 overflow-hidden focus-visible:-outline-offset-4"
        aria-label={`Pop-up shop today, ${popUp.date}, ${popUp.time}, ${popUp.address.line1}, ${popUp.address.line2}. See details`}
      >
        <span className="lb-marquee-track flex h-full w-max items-center text-[0.7rem] font-medium tracking-[0.24em] uppercase" aria-hidden="true">
          {run}
          {run}
          {run}
          {run}
        </span>
      </Link>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play pop-up banner" : "Pause pop-up banner"}
        className="absolute top-1/2 right-0 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-ink text-ivory/80 hover:text-ivory focus-visible:-outline-offset-4"
      >
        {paused ? <PlayIcon width={11} height={11} /> : <PauseIcon width={11} height={11} />}
      </button>
    </div>
  );
}
