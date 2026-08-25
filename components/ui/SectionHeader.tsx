import Reveal from "./Reveal";

type Props = {
  num: string;
  eyebrow: string;
  title: string;
  lead?: string;
  /** Set on the light section so the type flips to black. */
  invert?: boolean;
};

export default function SectionHeader({
  num,
  eyebrow,
  title,
  lead,
  invert = false,
}: Props) {
  return (
    <header className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
      <div>
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="display stroke-text text-[clamp(2.5rem,6vw,4.5rem)]">
              {num}
            </span>
            <span
              className={`text-[11px] font-semibold uppercase tracking-wide2 ${
                invert ? "text-night/50" : "text-smoke"
              }`}
            >
              {eyebrow}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <h2
            className={`display mt-4 text-balance text-[clamp(2.6rem,8vw,6rem)] ${
              invert ? "text-night" : "text-chalk"
            }`}
          >
            {title}
          </h2>
        </Reveal>
      </div>

      {lead ? (
        <Reveal delay={0.12}>
          <p
            className={`max-w-measure text-pretty text-[17px] leading-[1.7] sm:text-lg ${
              invert ? "text-night/70" : "text-smoke"
            }`}
          >
            {lead}
          </p>
        </Reveal>
      ) : null}
    </header>
  );
}
