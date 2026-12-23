import SectionHeader from "@/components/ui/SectionHeader";
import StackTable from "@/components/ui/StackTable";

/** The one light section — the page inverts here, then goes back to black. */
export default function Stack() {
  return (
    <section id="stack" className="on-light bg-white py-24 text-night sm:py-32">
      <div className="shell">
        <SectionHeader
          face="top"
          title="Stack"
          lead="S čím denně pracuju: nástroje, na kterých běží hotové weby, AI ve workflow a vlastní infrastruktura."
        />
        <StackTable className="mt-16 sm:mt-20" />
      </div>
    </section>
  );
}
