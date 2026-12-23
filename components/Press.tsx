import { PRESS } from "@/lib/content";
import { External } from "@/components/ui/Icons";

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
    <ul className={`grid gap-6 lg:grid-cols-3 ${className}`}>
      {PRESS.map((item) => (
        <li key={item.url}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full flex-col rounded-[1.75rem] bg-white p-7 text-night transition-shadow duration-300 hover:shadow-float"
          >
            <span className="flex items-center justify-between gap-4">
              <span className="title text-[1.7rem] leading-tight">{item.outlet}</span>
              <External className="h-5 w-5 shrink-0" />
            </span>
            <time dateTime={item.date} className="soft mt-10 text-[15px]">
              {label(item.date)}
            </time>
            <span className="mt-2 text-pretty text-xl font-semibold leading-snug tracking-[-0.02em]">
              {item.title}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
