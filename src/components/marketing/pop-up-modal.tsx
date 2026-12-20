"use client";

import Image from "next/image";
import Link from "next/link";
import { Allura } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { popUp } from "@/content/site";
import { usePopUpOn } from "@/lib/pop-up";
import { CloseIcon } from "@/components/ui/icons";
import { NewTabHint } from "@/components/ui/new-tab";
import { useModal } from "@/lib/a11y/use-modal";

const script = Allura({ weight: "400", subsets: ["latin"], display: "swap" });
const KEY = "lb_popup_event_dismissed";

/**
 * The in-person pop-up, announced in the same love-note style as the opening gift:
 * the flyer as a tilted snapshot beside the date, time and address. Shows once per
 * visitor a moment after the page settles, never on product or checkout pages, and
 * stops for good at the event's end time.
 */
export function PopUpModal() {
  const on = usePopUpOn();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!on) return;
    if (/^\/(products|checkout-preview)/.test(window.location.pathname)) return;
    try {
      if (localStorage.getItem(KEY) === popUp.endsAt) return;
    } catch {
      /* storage unavailable */
    }
    let timer: ReturnType<typeof setTimeout>;
    const show = () => {
      // Never on top of the bag or the menu: two modals at once strand keyboard focus. Try again shortly.
      if (Array.from(document.querySelectorAll('[role="dialog"]')).some((d) => !d.closest("[inert]"))) {
        timer = setTimeout(show, 4000);
        return;
      }
      setOpen(true);
    };
    timer = setTimeout(show, 1500);
    return () => clearTimeout(timer);
  }, [on]);

  function dismiss() {
    setOpen(false);
    try {
      localStorage.setItem(KEY, popUp.endsAt);
    } catch {
      /* ignore */
    }
  }

  useModal(rootRef, open && on, dismiss, { initialFocus: closeRef, fallback: "#main" });

  if (!open || !on) return null;

  return (
    <div ref={rootRef} className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 outline-none" role="dialog" aria-modal="true" aria-labelledby="popup-event-heading" tabIndex={-1}>
      {/* Backdrop: a click target for the mouse. Keyboard and screen readers use Close or Escape. */}
      <div aria-hidden="true" onClick={dismiss} className="fixed inset-0 bg-ink/50" />
      <div className="relative my-auto grid w-full max-w-[22rem] justify-items-center gap-6 bg-pink px-6 pt-11 pb-8 text-center text-ink shadow-2xl animate-fade-up md:max-w-[58rem] md:grid-cols-[0.8fr_1fr] md:items-center md:gap-14 md:px-14 md:py-14 md:text-left">
        <button
          ref={closeRef}
          type="button"
          onClick={dismiss}
          aria-label="Close"
          className="absolute top-2 right-2 inline-flex h-10 w-10 items-center justify-center hover:bg-white/60 focus-visible:outline-offset-0"
        >
          <CloseIcon width={20} height={20} />
        </button>
        <div className="w-[58%] rotate-[3deg] bg-white p-2.5 pb-3 shadow-[0_14px_30px_-14px_rgb(42_34_32/0.5)] md:w-full md:p-3.5">
          <Image
            src={popUp.flyer.src}
            alt={popUp.flyer.alt}
            width={popUp.flyer.width}
            height={popUp.flyer.height}
            sizes="(min-width: 768px) 360px, 200px"
            className="h-auto w-full"
          />
        </div>
        <div className="grid justify-items-center gap-3 md:justify-items-start md:gap-4">
          <p className="eyebrow text-rose-ink">Today Only · In Person</p>
          <h2 id="popup-event-heading" className={`${script.className} text-[3.6rem] leading-[0.9] font-normal whitespace-nowrap text-ink md:text-[5.4rem]`}>
            {popUp.accent} Shop
          </h2>
          <p className="p-serif text-[1.2rem] leading-[1.3] text-plum md:text-[1.5rem]">{popUp.text}</p>
          <p className="text-[0.78rem] font-medium tracking-[0.18em] uppercase text-ink">
            <span aria-hidden="true" className="mr-2 text-coral">
              ♥︎
            </span>
            {popUp.date} <span className="whitespace-nowrap">· {popUp.time}</span>
          </p>
          <address className="not-italic text-[0.95rem] text-ink">
            {popUp.address.line1}, {popUp.address.line2}
          </address>
          <div className="mt-1 flex flex-wrap justify-center gap-3 md:justify-start">
            <a href={popUp.directions} target="_blank" rel="noopener noreferrer" onClick={dismiss} className="btn border border-ink bg-ink text-ivory hover:border-plum hover:bg-plum">
              Get Directions
              <NewTabHint />
            </a>
            <Link href="/shop" onClick={dismiss} className="btn border border-ink text-ink hover:bg-white/60">
              Shop Online
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
