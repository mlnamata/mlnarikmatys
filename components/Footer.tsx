import Link from "next/link";
import { PROFILE, PROFILE_PATH } from "@/lib/content";
import Reveal from "@/components/ui/Reveal";
import CzechFlag from "@/components/ui/CzechFlag";

export default function Footer() {
  return (
    <footer id="kontakt" className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[460px] bg-[radial-gradient(60%_100%_at_50%_100%,rgba(0,163,255,0.20),transparent_70%)]"
      />

      <div className="shell relative">
        <Reveal>
          <p className="eyebrow">Kontakt</p>
        </Reveal>

        <Reveal delay={0.06}>
          <h2 className="display mt-5 text-balance text-[clamp(2.8rem,10vw,8rem)] text-chalk">
            Pojďme něco <span className="text-neon">postavit</span>
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href={`mailto:${PROFILE.email}`} className="btn-neon normal-case tracking-normal">
              {PROFILE.email}
            </a>
            <span className="pill">
              <CzechFlag className="h-2.5 w-[15px] rounded-[2px]" />
              {PROFILE.location}
            </span>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-8 text-[11px] font-semibold uppercase tracking-wide2 text-smoke sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} — {PROFILE.role}
          </p>
          <span className="flex flex-wrap items-center gap-6">
            <Link
              href={PROFILE_PATH}
              className="link-underline transition-colors duration-300 hover:text-chalk"
            >
              Profil
            </Link>
            <a
              href="#uvod"
              className="link-underline transition-colors duration-300 hover:text-chalk"
            >
              Zpět nahoru
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
