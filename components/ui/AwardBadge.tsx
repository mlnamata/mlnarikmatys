type Props = {
  index: number;
  name: string;
  kind: string;
  note: string;
};

/** One row in the awards list — hovers into a neon sticker. */
export default function AwardBadge({ index, name, kind, note }: Props) {
  return (
    <li className="group grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-5 gap-y-2 rounded-xl px-4 py-5 transition-colors duration-500 ease-soft hover:bg-neon lg:grid-cols-[auto_minmax(0,1.05fr)_minmax(0,1fr)]">
      <span className="display text-lg text-neon transition-colors duration-500 group-hover:text-night">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="min-w-0">
        <h3 className="display text-balance text-xl text-chalk transition-colors duration-500 group-hover:text-night">
          {name}
        </h3>
        <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide2 text-neon transition-colors duration-500 group-hover:text-night/70">
          {kind}
        </p>
      </div>

      <p className="col-start-2 text-sm leading-relaxed text-smoke transition-colors duration-500 group-hover:text-night/80 lg:col-start-3">
        {note}
      </p>
    </li>
  );
}
