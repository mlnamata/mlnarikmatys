import { PRESS } from "@/lib/content";

const DATE_FORMAT = new Intl.DateTimeFormat("cs-CZ", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

/** Full dates get formatted; a bare year is printed as it stands. */
function label(date: string) {
  return date.length === 4 ? date : DATE_FORMAT.format(new Date(date));
}

/**
 * Press coverage as a list of outbound links — the shape a crawler reads as
 * citations. Mirrored into NewsArticle nodes in the JSON-LD.
 */
export default function Press({ className = "" }: { className?: string }) {
  return (
    <ul className={`grid gap-x-10 gap-y-10 lg:grid-cols-3 ${className}`}>
      {PRESS.map((item) => (
        <li key={item.url}>
          <a href={item.url} target="_blank" rel="noopener noreferrer" className="group block">
            <span className="flex items-baseline justify-between gap-4">
              <span className="display text-[1.9rem] leading-[1.15]">{item.outlet}</span>
              <time dateTime={item.date} className="soft text-[15px]">
                {label(item.date)}
              </time>
            </span>
            <span className="mt-3 block text-pretty text-lg font-semibold leading-snug underline decoration-transparent decoration-2 underline-offset-4 transition-colors duration-200 group-hover:decoration-current">
              {item.title}
            </span>
            <span className="soft mt-2 block leading-relaxed">{item.note}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
