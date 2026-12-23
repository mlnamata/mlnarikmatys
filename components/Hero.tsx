import { PROFILE } from "@/lib/content";
import { ChevronDown } from "@/components/ui/Icons";
import Router from "@/components/ui/Router";

export default function Hero() {
  return (
    <section id="uvod" className="pb-20 pt-28 sm:pt-36 lg:pb-28 lg:pt-40">
      <div className="shell grid items-center gap-y-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-x-12">
        <div>
          <h1 className="title text-[clamp(2.85rem,min(8.6vw,13svh),7.25rem)] lg:text-[clamp(4rem,min(7.4vw,13svh),7.25rem)]">
            Napíšu kód,
            <br />
            navrhnu desku
            <br />a postavím stroj.
          </h1>
          <p className="soft mt-8 max-w-[34rem] text-pretty text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
            Jsem {PROFILE.name}, vývojář softwaru i hardwaru. Dělám weby v Next.js,
            elektroniku s firmwarem v jazyce C a vlastní CNC stroje.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href={`mailto:${PROFILE.email}`} className="btn-neon max-sm:w-full">
              Napsat e-mail
            </a>
            <a href="#hope-to-see" className="text-link">
              Prohlédnout projekt
              <ChevronDown />
            </a>
          </div>
        </div>
        <div className="max-lg:mx-auto max-lg:w-full max-lg:max-w-lg">
          <Router />
        </div>
      </div>
    </section>
  );
}
