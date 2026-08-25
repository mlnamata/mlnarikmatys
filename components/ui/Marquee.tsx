type Props = {
  items: readonly string[];
  reverse?: boolean;
  /** Neon band (default) or a quiet outlined band on the page background. */
  tone?: "neon" | "ghost";
};

/** Infinite ticker. The list is duplicated so the -50% translate loops seamlessly. */
export default function Marquee({ items, reverse = false, tone = "neon" }: Props) {
  const row = [...items, ...items];

  return (
    <div
      aria-hidden
      className={`relative flex overflow-hidden py-4 ${
        tone === "neon"
          ? "bg-neon text-night"
          : "border-y border-line bg-carbon text-smoke"
      }`}
    >
      <div
        className={`flex min-w-max ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="display flex items-center gap-8 px-8 text-[clamp(1.1rem,2.2vw,1.8rem)]"
          >
            {item}
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                tone === "neon" ? "bg-night/60" : "bg-neon"
              }`}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
