import { MANIFESTO, PASSIONS } from "@/lib/content";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";

export default function Mindset() {
  return (
    <section id="pristup" className="relative py-20 sm:py-28">
      <div className="shell">
        <SectionHeader num="04" eyebrow="Přístup a spolupráce" title="Jak pracuji" />

        {/* Manifesto — one statement, set as big as a headline. */}
        <Reveal className="mt-14">
          <blockquote className="display max-w-5xl text-balance text-[clamp(1.8rem,4.6vw,3.4rem)] leading-[1.05]">
            <span className="text-chalk">{MANIFESTO.lead}</span>{" "}
            <span className="text-neon">{MANIFESTO.accent}</span>
          </blockquote>
        </Reveal>

        {/* Team */}
        <Reveal delay={0.06} className="mt-12">
          <div className="relative overflow-hidden rounded-2xl border border-neon/40 bg-carbon p-7 sm:p-12">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_120%_at_0%_0%,rgba(0,163,255,0.16),transparent_60%)]"
            />
            <div className="relative grid gap-10 lg:grid-cols-[minmax(0,0.45fr)_minmax(0,1fr)] lg:gap-16">
              <div>
                <p className="eyebrow">Tým</p>
                <p className="display mt-4 text-[clamp(2rem,4vw,3rem)] text-chalk">
                  Dodáváme{" "}
                  <span className="whitespace-nowrap text-neon">ve dvou</span>
                </p>
              </div>

              <div className="space-y-5">
                <p className="text-pretty text-lg leading-[1.7] text-chalk">
                  Webové projekty dotahuji v úzké spolupráci s bratrem. Rozdělené
                  role, sdílený standard: projekt se nepovažuje za hotový na
                  devadesáti procentech.
                </p>
                <p className="lead">
                  Ta poslední desetina — edge case, výkon, přístupnost, deploy
                  pipeline — je přesně ta část, která odděluje demo od produktu.
                </p>
                <ul className="flex flex-wrap gap-2 pt-2">
                  {["100% dotažené", "code review", "sdílený standard", "žádné resty"].map(
                    (tag) => (
                      <li key={tag} className="pill">
                        {tag}
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Passions */}
        <div className="mt-12">
          <Reveal>
            <h3 className="eyebrow">Mimo práci</h3>
          </Reveal>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {PASSIONS.map((p, i) => (
              <Reveal
                key={p.title}
                delay={i * 0.06}
                className="card card-flip group p-7"
              >
                <h4 className="display text-2xl text-chalk transition-colors duration-500 group-hover:text-night">
                  {p.title}
                </h4>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide2 text-neon transition-colors duration-500 group-hover:text-night/70">
                  {p.meta}
                </p>
                <p className="mt-4 text-[15px] leading-[1.7] text-smoke transition-colors duration-500 group-hover:text-night/80">
                  {p.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
