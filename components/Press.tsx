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
 * Press coverage, rendered as an ordered list of outbound links — the shape a
 * crawler reads as citations. Mirrored into NewsArticle nodes in the JSON-LD.
 */
export default function Press({ className }: { className?: string }) {
  return (
    <ul className={`grid gap-4 lg:grid-cols-3 ${className ?? ""}`}>
      {PRESS.map((item) => (
        <li key={item.url}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="card card-flip group flex h-full flex-col p-6 sm:p-7"
          >
            <div className="flex items-baseline justify-between gap-3">
              <span className="display text-lg text-neon transition-colors duration-500 group-hover:text-night">
                {item.outlet}
              </span>
              <time
                dateTime={item.date}
                className="text-[11px] font-semibold uppercase tracking-wide2 text-smoke transition-colors duration-500 group-hover:text-night/70"
              >
                {label(item.date)}
              </time>
            </div>

            <p className="mt-4 text-pretty text-[15px] font-semibold leading-snug text-chalk transition-colors duration-500 group-hover:text-night">
              {item.title}
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-smoke transition-colors duration-500 group-hover:text-night/80">
              {item.note}
            </p>

            <span className="mt-auto pt-6 text-[11px] font-semibold uppercase tracking-wide2 text-smoke transition-colors duration-500 group-hover:text-night">
              Číst článek <span aria-hidden>↗</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
