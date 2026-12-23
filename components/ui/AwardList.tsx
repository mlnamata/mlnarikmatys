import { AWARDS } from "@/lib/content";

/** Awards as a plain table-like list. Inherits the colour of its section. */
export default function AwardList({ className = "" }: { className?: string }) {
  return (
    <ul className={className}>
      {AWARDS.map((a) => (
        <li
          key={a.name}
          className="rule grid gap-x-10 gap-y-1 border-t py-5 last:border-b md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-baseline"
        >
          <p className="display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.15]">{a.name}</p>
          <p className="font-semibold">{a.kind}</p>
          <p className="soft leading-relaxed">{a.note}</p>
        </li>
      ))}
    </ul>
  );
}
