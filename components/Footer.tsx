import Link from "next/link";
import { PROFILE, PROFILE_PATH } from "@/lib/content";
import CzechFlag from "@/components/ui/CzechFlag";

export default function Footer() {
  return (
    <footer id="kontakt" className="on-deep bg-neon-deep pb-8 pt-24 text-white sm:pt-32">
      <div className="shell">
        <h2 className="display text-balance text-[clamp(3.4rem,12vw,11rem)]">
          Pojďme něco postavit
        </h2>
        <a
          href={`mailto:${PROFILE.email}`}
          className="mt-8 inline-block break-words text-[clamp(1.5rem,4vw,3rem)] font-semibold leading-tight underline decoration-2 underline-offset-8 hover:decoration-4"
        >
          {PROFILE.email}
        </a>

        <div className="rule mt-24 flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-3">
            <CzechFlag className="h-3 w-[18px]" />
            {PROFILE.name}, {new Date().getFullYear()}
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
