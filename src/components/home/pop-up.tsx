import Image from "next/image";
import { popUp } from "@/content/site";
import { ArrowRightIcon } from "@/components/ui/icons";
import { NewTabHint } from "@/components/ui/new-tab";

/** True until the pop-up ends. The home page revalidates every minute, so the section drops off on its own. */
export function popUpIsOn(now = Date.now()) {
  return now < Date.parse(popUp.endsAt);
}

/** In-person pop-up: the flyer beside the date, time, address and a directions link. Home only, while the event is on. */
export function PopUp() {
  return (
    <section id="pop-up" aria-labelledby="pop-up-heading" className="scroll-mt-28 bg-blush">
      <div className="container-lb grid items-center gap-8 py-12 md:grid-cols-2 md:gap-14 md:py-20">
        <div className="relative mx-auto w-full max-w-sm md:max-w-md">
          <Image
            src={popUp.flyer.src}
            alt={popUp.flyer.alt}
            width={popUp.flyer.width}
            height={popUp.flyer.height}
            sizes="(min-width: 768px) 28rem, 90vw"
            className="h-auto w-full shadow-lg"
          />
        </div>
        <div className="flex flex-col items-start text-left">
          <p className="eyebrow">{popUp.eyebrow}</p>
          <h2 id="pop-up-heading" className="h-display mt-3 text-5xl md:text-6xl">
            {popUp.headline} <em className="h-italic text-rose-ink">{popUp.accent}</em>
          </h2>
          <p className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-plum">{popUp.text}</p>
          <dl className="mt-7 grid gap-4 text-ink">
            <div>
              <dt className="text-[0.68rem] tracking-luxe uppercase text-plum">When</dt>
              <dd className="mt-1 text-lg">
                {popUp.date}
                <br />
                {popUp.time}
              </dd>
            </div>
            <div>
              <dt className="text-[0.68rem] tracking-luxe uppercase text-plum">Where</dt>
              <dd className="mt-1 text-lg">
                <address className="not-italic">
                  {popUp.address.line1}
                  <br />
                  {popUp.address.line2}
                </address>
              </dd>
            </div>
          </dl>
          <a href={popUp.directions} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8 inline-flex items-center gap-2">
            Get Directions
            <NewTabHint /> <ArrowRightIcon width={12} height={12} />
          </a>
        </div>
      </div>
    </section>
  );
}
