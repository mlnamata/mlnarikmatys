import Press from "@/components/Press";
import AwardList from "@/components/ui/AwardList";
import SectionHeader from "@/components/ui/SectionHeader";

/** The main project with everything that belongs to it: work, awards, press. */
export default function HopeToSee() {
  return (
    <section id="hope-to-see" className="on-deep bg-neon-deep py-24 text-white sm:py-32">
      <div className="shell">
        <SectionHeader
          face="left"
          title="Hope To See"
          lead="Chytré brýle s umělou inteligencí pro slabozraké. Měl jsem na starosti hardware: návrh a stavbu elektroniky a firmware v jazyce C."
        />

        <div className="mt-14 grid gap-6 text-lg leading-[1.7] lg:grid-cols-2 lg:gap-16">
          <p className="max-w-measure text-pretty">
            Od schématu přes osazení desky až po kód, který na ní běží. Elektronika,
            firmware i technická obhajoba na jednom místě.
          </p>
          <p className="max-w-measure text-pretty">
            Projekt prošel několika národními soutěžemi. Před každou porotou jsem
            obhajoval technické řešení: jak hardware funguje, proč je postavený právě
            takhle a kde jsou jeho limity.
          </p>
        </div>

        <h3 className="display mt-20 text-[clamp(2.2rem,4.6vw,3.6rem)]">Ocenění</h3>
        <AwardList className="mt-8" />

        <h3 className="display mt-20 text-[clamp(2.2rem,4.6vw,3.6rem)]">Psali o nás</h3>
        <Press className="mt-8" />
      </div>
    </section>
  );
}
