import { PROFILE_PATH } from "@/lib/content";
import Press from "@/components/Press";
import Reveal from "@/components/ui/Reveal";

/** Coverage of the project — the one piece of the profile that stays public. */
export default function PressSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="shell">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Média</p>
              <h2 className="display mt-4 text-[clamp(1.8rem,4.6vw,3rem)] text-chalk">
                Psali o nás
              </h2>
            </div>
            <a
              href={PROFILE_PATH}
              className="link-underline text-[11px] font-semibold uppercase tracking-wide2 text-smoke transition-colors duration-300 hover:text-chalk"
            >
              Celý profil <span aria-hidden>→</span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <Press className="mt-10" />
        </Reveal>
      </div>
    </section>
  );
}
