import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  AWARDS,
  BIO,
  FAQ,
  PHOTOS,
  PROFILE,
  PROFILE_PATH,
  SITE_URL,
  STACK_GROUPS,
} from "@/lib/content";
import Logo from "@/components/ui/Logo";
import Press from "@/components/Press";
import { ProfileJsonLd } from "@/components/JsonLd";
import CzechFlag from "@/components/ui/CzechFlag";

const TITLE = `Kdo je ${PROFILE.name}?`;

export const metadata: Metadata = {
  title: TITLE,
  description: BIO.short,
  alternates: { canonical: PROFILE_PATH },
  openGraph: {
    title: `${TITLE} — ${PROFILE.role}`,
    description: BIO.short,
    url: `${SITE_URL}${PROFILE_PATH}`,
    type: "profile",
    locale: "cs_CZ",
    images: PHOTOS.map((p) => ({
      url: p.src,
      width: p.width,
      height: p.height,
      alt: p.alt,
    })),
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: BIO.short,
    images: [PHOTOS[0].src],
  },
};

/**
 * The entity page — one URL that answers "kdo je Matyáš Mlnařík" completely:
 * portrait, full bio, hard facts, awards, stack and Q&A. Written flat and
 * semantic so a crawler or an assistant can lift any part of it verbatim.
 */
export default function ProfilePage() {
  return (
    <div className="pt-32 pb-24 sm:pt-36">
      <ProfileJsonLd />
      <article className="shell">
        <nav aria-label="Drobečková navigace" className="eyebrow">
          <Link href="/" className="link-underline hover:text-chalk">
            Úvod
          </Link>
          <span className="px-2 text-line" aria-hidden>
            /
          </span>
          <span className="text-chalk">Profil</span>
        </nav>

        <header className="mt-8 border-b border-line pb-12">
          <h1 className="display text-balance text-[clamp(2.4rem,7vw,5.5rem)] text-chalk">
            Kdo je <span className="text-neon">{PROFILE.name}</span>?
          </h1>
          <p className="lead mt-6 text-pretty text-lg">{BIO.short}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="pill">
              <CzechFlag className="h-2.5 w-[15px] rounded-[2px]" />
              {PROFILE.location}
            </span>
            <span className="pill">{PROFILE.role}</span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="pill text-chalk transition-colors duration-300 hover:border-neon hover:text-neon"
            >
              {PROFILE.email}
            </a>
          </div>
        </header>

        {/* Photos — the only place on the site where they appear. */}
        <section aria-labelledby="fotografie" className="mt-14">
          <h2 id="fotografie" className="sr-only">
            Fotografie
          </h2>
          <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
            {PHOTOS.map((photo, i) => (
              <figure key={photo.src} className="card overflow-hidden p-0">
                <div
                  className={`relative w-full ${i === 0 ? "aspect-[3/4]" : "aspect-square"}`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    priority={i === 0}
                    sizes="(min-width: 640px) 45vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="border-t border-line p-5 text-[13px] leading-relaxed text-smoke">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section aria-labelledby="zivotopis" className="mt-16">
          <h2 id="zivotopis" className="display text-[clamp(1.8rem,4vw,2.8rem)] text-chalk">
            Profil
          </h2>
          <div className="mt-7 max-w-measure space-y-5">
            {BIO.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="text-pretty text-[17px] leading-[1.8] text-smoke">
                {p}
              </p>
            ))}
          </div>

          <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BIO.facts.map((row) => (
              <div key={row.k} className="rounded-xl border border-line bg-steel p-5">
                <dt className="eyebrow">{row.k}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-chalk">{row.v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="oceneni" className="mt-16">
          <h2 id="oceneni" className="display text-[clamp(1.8rem,4vw,2.8rem)] text-chalk">
            Ocenění
          </h2>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2">
            {AWARDS.map((a) => (
              <li key={a.name} className="card p-6">
                <p className="display text-xl text-chalk">{a.name}</p>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide2 text-neon">
                  {a.kind}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-smoke">{a.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="media" className="mt-16">
          <h2 id="media" className="display text-[clamp(1.8rem,4vw,2.8rem)] text-chalk">
            Psali o nás
          </h2>
          <p className="lead mt-4">
            Mediální pokrytí projektu Hope To See, kde měl Matyáš Mlnařík na
            starosti hardware a firmware.
          </p>
          <Press className="mt-7" />
        </section>

        <section aria-labelledby="technologie" className="mt-16">
          <h2 id="technologie" className="display text-[clamp(1.8rem,4vw,2.8rem)] text-chalk">
            Technologie
          </h2>
          <div className="mt-7 grid gap-5 lg:grid-cols-3">
            {STACK_GROUPS.map((g) => (
              <div key={g.id} className="card p-6 sm:p-7">
                <h3 className="display text-xl text-chalk">{g.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-smoke">{g.note}</p>
                <dl className="mt-5 space-y-3">
                  {g.items.map((item) => (
                    <div key={item.k}>
                      <dt className="text-[11px] font-semibold uppercase tracking-wide2 text-neon">
                        {item.k}
                      </dt>
                      <dd className="mt-1 text-[14px] leading-relaxed text-smoke">{item.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="otazky" className="mt-16">
          <h2 id="otazky" className="display text-[clamp(1.8rem,4vw,2.8rem)] text-chalk">
            Otázky a odpovědi
          </h2>
          <dl className="mt-7 grid gap-5 lg:grid-cols-2">
            {FAQ.map((item) => (
              <div key={item.q} className="card p-6 sm:p-7">
                <dt className="display text-[clamp(1.05rem,2vw,1.35rem)] text-neon">
                  {item.q}
                </dt>
                <dd className="mt-4 text-[15px] leading-relaxed text-smoke">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <footer className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
          <Logo className="text-xl" />
          <div className="flex flex-wrap items-center gap-3">
            <a href={`mailto:${PROFILE.email}`} className="btn-neon normal-case tracking-normal">
              {PROFILE.email}
            </a>
            <Link href="/" className="btn-outline">
              Zpět na web
            </Link>
          </div>
        </footer>
      </article>
    </div>
  );
}
