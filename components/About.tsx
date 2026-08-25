import { BIO, FAQ, PROFILE, PROFILE_PATH } from "@/lib/content";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import Press from "@/components/Press";

/**
 * The profile section — prose bio and explicit Q&A, no imagery.
 * Everything here is plain text in the DOM on purpose: it is what a search
 * engine snippets and what an assistant reads when asked "kdo je Matyáš
 * Mlnařík". The photos live on the dedicated profile page.
 */
export default function About() {
  return (
    <section id="kdo-jsem" className="relative py-20 sm:py-28">
      <div className="shell">
        <SectionHeader
          num="01"
          eyebrow="Profil"
          title="Kdo jsem"
          lead={BIO.short}
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.72fr)]">
          <Reveal className="card p-7 sm:p-9">
            <div className="space-y-5">
              {BIO.paragraphs.map((p, i) => (
                <p
                  key={p.slice(0, 24)}
                  className={
                    i === 0
                      ? "text-pretty text-lg leading-[1.7] text-chalk"
                      : "lead max-w-none"
                  }
                >
                  {p}
                </p>
              ))}
            </div>

            <a
              href={PROFILE_PATH}
              className="btn-outline mt-9 normal-case tracking-normal"
            >
              Celý profil {PROFILE.name.split(" ")[0]}e
              <span aria-hidden>→</span>
            </a>
          </Reveal>

          <Reveal delay={0.08} className="card p-7 sm:p-9">
            <p className="eyebrow">Základní údaje</p>
            <dl className="mt-6 divide-y divide-line">
              {BIO.facts.map((row) => (
                <div key={row.k} className="grid gap-1 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-wide2 text-smoke">
                    {row.k}
                  </dt>
                  <dd className="text-[15px] leading-relaxed text-chalk">{row.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="mt-16">
          <Reveal>
            <h3 className="display text-[clamp(1.6rem,3.4vw,2.4rem)] text-chalk">
              Psali o nás
            </h3>
          </Reveal>
          <Reveal delay={0.06}>
            <Press className="mt-8" />
          </Reveal>
        </div>

        {/* Q&A — the literal questions people (and assistants) ask. */}
        <div className="mt-16">
          <Reveal>
            <h3 className="display text-[clamp(1.6rem,3.4vw,2.4rem)] text-chalk">
              Časté otázky
            </h3>
          </Reveal>

          <dl className="mt-8 grid gap-5 lg:grid-cols-2">
            {FAQ.map((item, i) => (
              <Reveal key={item.q} delay={i * 0.04} className="card p-6 sm:p-7">
                <dt className="display text-[clamp(1.05rem,2vw,1.35rem)] text-neon">
                  {item.q}
                </dt>
                <dd className="mt-4 text-[15px] leading-relaxed text-smoke">
                  {item.a}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
