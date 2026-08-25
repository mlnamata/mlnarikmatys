import { AWARDS } from "@/lib/content";
import AwardBadge from "@/components/ui/AwardBadge";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";

const FACTS = [
  { k: "Role", v: "Hardware a firmware" },
  { k: "Stack", v: "Embedded C" },
  { k: "Ocenění", v: `${AWARDS.length}×` },
  { k: "Stav", v: "Dokončeno" },
] as const;

export default function HopeToSee() {
  return (
    <section id="hope-to-see" className="relative py-20 sm:py-28">
      <div className="shell">
        <SectionHeader
          num="01"
          eyebrow="Hlavní projekt"
          title="Hope To See"
          lead="Projekt, kde jsem měl na starosti hardware — návrh a stavbu elektroniky, firmware v jazyce C a komunikaci technické části směrem ven."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          <Reveal className="card p-7 sm:p-9">
            <p className="text-pretty text-lg leading-[1.7] text-chalk">
              Elektronika, firmware a technická obhajoba na jednom místě. Od
              schématu a osazení desky po kód, který na ní běží.
            </p>
            <p className="lead mt-5">
              Projekt prošel několika národními soutěžemi a porotami. Před každou
              z nich jsem obhajoval technické řešení — jak hardware funguje, proč
              je postavený právě takhle a kde jsou jeho limity.
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-4">
              {FACTS.map((row) => (
                <div
                  key={row.k}
                  className="rounded-xl border border-line bg-steel p-5"
                >
                  <dt className="eyebrow">{row.k}</dt>
                  <dd className="display mt-3 text-xl text-neon">{row.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.08} className="card p-4 sm:p-6">
            <h3 className="eyebrow px-4 pb-3 pt-3">Ocenění</h3>
            <ul className="divide-y divide-line">
              {AWARDS.map((a, i) => (
                <AwardBadge
                  key={a.name}
                  index={i}
                  name={a.name}
                  kind={a.kind}
                  note={a.note}
                />
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
