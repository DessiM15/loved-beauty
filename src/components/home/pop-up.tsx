import Image from "next/image";
import Link from "next/link";
import { popUp, site } from "@/content/site";
import { NewTabHint } from "@/components/ui/new-tab";

/** True while the pop-up is on. The home page revalidates every minute, so the section drops off on its own after `endsAt`. */
export function popUpIsOn(now = Date.now()) {
  return popUp.endsAt === null || now < Date.parse(popUp.endsAt);
}

/** Pop-up announcement on the home page: a shoot photo beside the news and two ways to stay close. */
export function PopUp() {
  return (
    <section id="pop-up" aria-labelledby="pop-up-heading" className="scroll-mt-28 bg-blush">
      <div className="container-lb grid items-center gap-8 py-12 md:grid-cols-2 md:gap-14 md:py-20">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden md:max-w-md">
          <Image src={popUp.photo.src} alt={popUp.photo.alt} fill sizes="(min-width: 768px) 28rem, 90vw" className="object-cover" />
        </div>
        <div className="flex flex-col items-start text-left">
          <p className="eyebrow">{popUp.eyebrow}</p>
          <h2 id="pop-up-heading" className="h-display mt-3 text-5xl md:text-6xl">
            {popUp.headline} <em className="h-italic text-rose-ink">{popUp.accent}</em>
          </h2>
          <p className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-plum">{popUp.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Follow on Instagram
              <NewTabHint />
            </a>
            <Link href="/shop" className="btn btn-outline">
              Shop Online
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
