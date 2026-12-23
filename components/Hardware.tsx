import { HARDWARE } from "@/lib/content";
import Router from "@/components/ui/Router";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Hardware() {
  const [machines, ...rest] = HARDWARE;

  return (
    <section id="hardware" className="on-blue bg-neon py-24 text-night sm:py-32">
      <div className="shell">
        <SectionHeader
          face="right"
          title="Stroje"
          lead="Fyzická část práce: stavba strojů, výroba z oceli a dřeva a analýza historických objektů."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-16">
          <Router />
          <Discipline {...machines} />
        </div>

        <div className="mt-20 grid gap-x-16 gap-y-16 lg:grid-cols-2">
          {rest.map((block) => (
            <Discipline key={block.title} {...block} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Discipline({ title, body, items }: (typeof HARDWARE)[number]) {
  return (
    <article>
      <h3 className="display text-balance text-[clamp(2rem,3.6vw,3rem)] leading-[1.12]">{title}</h3>
      <p className="lead mt-4">{body}</p>
      <ul className="mt-6">
        {items.map((item) => (
          <li key={item} className="rule border-t py-2.5 last:border-b">
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}
