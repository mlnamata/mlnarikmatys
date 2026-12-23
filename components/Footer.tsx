import Link from "next/link";
import { PROFILE, PROFILE_PATH } from "@/lib/content";
import CzechFlag from "@/components/ui/CzechFlag";
import LogoMark from "@/components/ui/LogoMark";

export default function Footer() {
  return (
    <footer
      id="kontakt"
      className="on-dark rounded-t-[2rem] bg-night text-chalk md:rounded-t-[3.5rem]"
    >
      <div className="shell pb-10 pt-24 lg:pt-36">
        <h2 className="title text-[clamp(3.1rem,10.5vw,9rem)]">
          Tak co
          <br />
          postavíme?
        </h2>
        <p className="soft mt-8 max-w-[30rem] text-balance text-lg leading-relaxed sm:text-xl">
          Napiš mi, co potřebuješ. Na začátek stačí jedna věta.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a href={`mailto:${PROFILE.email}`} className="btn-neon max-sm:w-full">
            Napsat e-mail
          </a>
          {/* The address as text too, for anyone without a mail client set up. */}
          <span className="select-all text-lg font-medium">{PROFILE.email}</span>
        </div>

        <div className="rule mt-24 flex flex-col gap-6 border-t pt-8 sm:flex-row sm:items-center sm:justify-between lg:mt-32">
          <p className="flex items-center gap-3">
            <LogoMark className="h-8 w-8" />
            {PROFILE.name}, {new Date().getFullYear()}
            <CzechFlag className="h-3 w-[18px] rounded-[2px]" />
          </p>
          <p className="flex gap-6">
            <Link href={PROFILE_PATH} className="link">
              Profil
            </Link>
            <a href="#obsah" className="link">
              Zpět nahoru
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
