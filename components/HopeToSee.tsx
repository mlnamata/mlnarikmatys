import Press from "@/components/Press";
import Heading from "@/components/ui/Heading";

/** The main project: what it is, what was mine, and who wrote about it. */
export default function HopeToSee() {
  return (
    <section id="hope-to-see" className="pb-24 lg:pb-36">
      <div className="shell">
        <Heading>
          Brýle pro lidi,
          <br />
          kteří špatně vidí.
        </Heading>

        <div className="on-deep mt-12 overflow-hidden rounded-[1.75rem] bg-neon-deep lg:rounded-[2.5rem]">
          <Glasses />
        </div>

        <div className="mt-8 grid gap-x-12 gap-y-5 lg:mt-10 lg:grid-cols-2">
          <h3 className="title text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.1]">Hope To See</h3>
          <div className="soft max-w-[38rem] space-y-4 text-pretty text-lg leading-relaxed">
            <p>
              Chytré brýle s umělou inteligencí pro slabozraké. Měl jsem na starosti
              hardware: návrh a stavbu elektroniky, osazení desky a firmware v jazyce C.
            </p>
            <p>
              Před porotami jsem obhajoval technické řešení. Jak hardware funguje, proč je
              postavený právě takhle a kde jsou jeho limity.
            </p>
          </div>
        </div>

        <h3 className="title mt-24 text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.1] lg:mt-32">
          Psali o nás.
        </h3>
        <Press className="mt-8" />
      </div>
    </section>
  );
}

/** A plain drawing of a pair of glasses; one lens sharp, the other out of focus. */
function Glasses() {
  return (
    <svg
      viewBox="0 0 1280 560"
      role="img"
      aria-label="Kresba brýlí: jedním sklem je vidět rozmazaně, druhým ostře"
      className="block w-full max-sm:h-72 max-sm:object-cover"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <filter id="blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
        <clipPath id="lens-left">
          <rect x="276" y="150" width="320" height="250" rx="84" />
        </clipPath>
        <clipPath id="lens-right">
          <rect x="684" y="150" width="320" height="250" rx="84" />
        </clipPath>
      </defs>

      <g clipPath="url(#lens-left)">
        <rect x="276" y="150" width="320" height="250" fill="#00A3FF" />
        <Mark x={352} blurred />
      </g>
      <g clipPath="url(#lens-right)">
        <rect x="684" y="150" width="320" height="250" fill="#00A3FF" />
        <Mark x={760} />
      </g>

      <g fill="none" stroke="#08090C" strokeWidth="30" strokeLinecap="round">
        <rect x="276" y="150" width="320" height="250" rx="84" />
        <rect x="684" y="150" width="320" height="250" rx="84" />
        <path d="M596 236C616 212 664 212 684 236" />
        <path d="M276 226L150 196M1004 226L1130 196" />
      </g>
    </svg>
  );
}

/** The motif seen through both lenses: a square with its exponent, as in the logo. */
function Mark({ x, blurred = false }: { x: number; blurred?: boolean }) {
  return (
    <g filter={blurred ? "url(#blur)" : undefined}>
      <rect x={x} y="224" width="122" height="122" fill="#fff" />
      <rect x={x + 98} y="190" width="58" height="58" fill="#08090C" />
    </g>
  );
}
