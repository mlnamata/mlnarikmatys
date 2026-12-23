import { CAPABILITIES } from "@/lib/content";
import FaceCube, { type Face } from "@/components/ui/FaceCube";

/* The cube unfolded: each discipline is one face and keeps its colour in the
   section it leads to. */
const PANEL: Record<Face, string> = {
  top: "on-light bg-white text-night",
  left: "on-deep bg-neon-deep text-white",
  right: "on-blue bg-neon text-night",
};

export default function Capabilities() {
  return (
    <section aria-label="Co dělám" className="pb-24 sm:pb-32">
      <ul className="grid md:grid-cols-3">
        {CAPABILITIES.map((c) => (
          <li key={c.title} className={PANEL[c.face]}>
            <a
              href={c.href}
              className="group flex h-full flex-col px-5 py-10 -outline-offset-8 sm:px-8 md:min-h-[26rem] lg:px-12 lg:py-12"
            >
              <FaceCube face={c.face} className="h-20 w-auto self-start md:h-24" />
              <span className="display mt-10 text-[clamp(3rem,6.4vw,6rem)] decoration-[0.05em] underline-offset-[0.14em] group-hover:underline md:mt-auto">
                {c.title}
              </span>
              <span className="mt-3 max-w-[40ch] text-pretty text-lg leading-relaxed">{c.body}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
