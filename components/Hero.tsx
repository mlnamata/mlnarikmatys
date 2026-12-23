import { PROFILE } from "@/lib/content";
import HeroCube from "@/components/ui/HeroCube";

export default function Hero() {
  return (
    <section
      id="uvod"
      className="flex min-h-[100svh] flex-col justify-between overflow-hidden pb-10 pt-24 sm:pb-14 sm:pt-32"
    >
      <div className="shell grid flex-1 items-center gap-y-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-x-16">
        {/* Sized from the width of "Mlnařík" in Anton (3.3em) so it fills its column. */}
        <h1 className="display -ml-[0.035em] text-[min((100vw-40px)/3.36,30svh)] leading-[1.2] sm:text-[min((100vw-64px)/3.36,30svh)] lg:text-[min(15.6vw,224px,27svh)]">
          <span className="block">{PROFILE.displayName[0]}</span>{" "}
          <span className="block">{PROFILE.displayName[1]}</span>
        </h1>
        <HeroCube className="mx-auto w-[min(62vw,34svh)] lg:w-[min(31vw,440px,48svh)]" />
      </div>

      <div className="shell mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
        <p className="max-w-[34ch] text-pretty text-[clamp(1.35rem,2.4vw,2rem)] leading-[1.35]">
          Stavím weby, elektroniku i stroje. Od prvního řádku kódu až po ocel.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#hope-to-see" className="btn-neon">
            Prohlédnout projekt
          </a>
          <a href={`mailto:${PROFILE.email}`} className="btn-outline">
            Napsat e-mail
          </a>
        </div>
      </div>
    </section>
  );
}
