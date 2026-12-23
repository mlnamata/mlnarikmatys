import { AWARDS } from "@/lib/content";

/** Awards as a plain list, for the profile page. */
export default function AwardList({ className = "" }: { className?: string }) {
  return (
    <ul className={className}>
      {AWARDS.map((a) => (
        <li
          key={a.name}
          className="rule grid gap-x-10 gap-y-1.5 border-t py-6 last:border-b md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-baseline"
        >
          <p className="title text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.15]">{a.name}</p>
          <p className="leading-relaxed">
            <strong className="block font-semibold">{a.kind}</strong>
            <span className="soft">{a.note}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}
