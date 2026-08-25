import { STACK_GROUPS } from "@/lib/content";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";

/** The one light section — the page inverts here, then goes back to black. */
export default function TechStack() {
  return (
    <section id="stack" className="relative bg-chalk py-20 text-night sm:py-28">
      <div className="shell">
        <SectionHeader
          num="03"
          eyebrow="Nástroje a workflow"
          title="Stack"
          lead="Prostředí, ve kterém se reálně pracuje: produkční stack, AI ve workflow a vlastní infrastruktura, která běží nonstop."
          invert
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {STACK_GROUPS.map((group, i) => (
            <Reveal
              key={group.id}
              delay={i * 0.08}
              className="group flex h-full flex-col rounded-2xl border border-night/10 bg-white p-7 transition-all duration-500 ease-soft hover:-translate-y-1 hover:border-neon hover:shadow-neon-sm sm:p-8"
            >
              <div className="flex items-baseline gap-3">
                <span className="display text-2xl text-neon">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="display text-2xl text-night">{group.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-night/60">{group.note}</p>

              <dl className="mt-7 flex-1 divide-y divide-night/10 border-t border-night/10">
                {group.items.map((item) => (
                  <div key={item.k} className="py-4">
                    <dt className="text-[11px] font-semibold uppercase tracking-wide2 text-night/45">
                      {item.k}
                    </dt>
                    <dd className="mt-1.5 text-[15px] font-medium leading-relaxed text-night">
                      {item.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
