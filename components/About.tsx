import Link from "next/link";
import { PASSIONS, PROFILE_PATH, TOOLS } from "@/lib/content";
import Heading from "@/components/ui/Heading";
import { ChevronRight } from "@/components/ui/Icons";

const CARD = [
  "bg-white text-night lg:-rotate-2",
  "bg-neon text-night lg:translate-y-6 lg:rotate-2",
  "bg-night text-white lg:rotate-1",
  "bg-neon-deep text-white lg:translate-y-6 lg:-rotate-1",
] as const;

export default function About() {
  return (
    <>
      <section id="o-mne" className="overflow-x-clip pb-24 lg:pb-40">
        <div className="shell grid items-center gap-x-16 gap-y-14 lg:grid-cols-2">
          <div>
            <Heading>Ahoj, jsem Matyáš.</Heading>
            <div className="soft mt-8 max-w-[34rem] space-y-5 text-pretty text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
              <p>
                Baví mě obě strany jednoho systému: software, který stroj řídí, i stroj,
                který musí držet toleranci. Proto si obě stavím sám.
              </p>
              <p>
                Na webech dělám s bratrem. Máme jedno pravidlo: projekt není hotový, když je
                hotový z devadesáti procent.
              </p>
            </div>
            <Link href={PROFILE_PATH} className="text-link mt-8">
              Celý profil
              <ChevronRight />
            </Link>
          </div>

          <ul aria-label="Co mě baví mimo práci" className="grid gap-4 sm:grid-cols-2">
            {PASSIONS.map((p, i) => (
              <li
                key={p.title}
                className={`flex flex-col rounded-[1.75rem] p-6 shadow-float sm:min-h-[13.5rem] ${CARD[i]}`}
              >
                <h3 className="title text-[1.7rem] leading-[1.08]">{p.title}</h3>
                <p className="mt-auto pt-6 leading-relaxed">{p.meta}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="nastroje" className="shell pb-28 lg:pb-40">
        <h2 id="nastroje" className="soft text-lg sm:text-xl">
          S čím pracuju.
        </h2>
        <ul className="title mt-5 flex flex-wrap gap-x-8 gap-y-3 text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.15]">
          {TOOLS.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
          <li>
            <Link
              href={`${PROFILE_PATH}#technologie`}
              className="inline-flex items-center gap-2 text-neon-deep hover:underline hover:decoration-2 hover:underline-offset-8"
            >
              Celý přehled
              <ChevronRight className="h-[0.7em] w-[0.7em]" />
            </Link>
          </li>
        </ul>
      </section>
    </>
  );
}
