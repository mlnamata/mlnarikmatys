import type { Metadata } from "next";
import Image from "next/image";
import {
  BIO,
  FAQ,
  PHOTOS,
  PROFILE,
  PROFILE_PATH,
  SITE_URL,
} from "@/lib/content";
import Footer from "@/components/Footer";
import Press from "@/components/Press";
import { ProfileJsonLd } from "@/components/JsonLd";
import AwardList from "@/components/ui/AwardList";
import StackTable from "@/components/ui/StackTable";

const H2 = "display text-balance text-[clamp(2.8rem,7vw,6rem)]";
const TITLE = `Kdo je ${PROFILE.name}?`;

export const metadata: Metadata = {
  title: { absolute: `${TITLE} — vývojář softwaru i hardwaru` },
  description: BIO.short,
  alternates: { canonical: PROFILE_PATH },
  openGraph: {
    title: `${TITLE} — ${PROFILE.role}`,
    description: BIO.short,
    url: `${SITE_URL}${PROFILE_PATH}`,
    type: "profile",
    locale: "cs_CZ",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: BIO.short,
  },
};

/**
 * The entity page — one URL that answers "kdo je Matyáš Mlnařík" completely:
 * portrait, full bio, hard facts, awards, stack and Q&A. Written flat and
 * semantic so a crawler or an assistant can lift any part of it verbatim.
 */
export default function ProfilePage() {
  return (
    <>
      <ProfileJsonLd />
      <article className="pt-32 sm:pt-44">
        <header className="shell pb-20">
          <h1 className="display text-balance text-[clamp(3rem,9.5vw,8.5rem)] leading-[1.24]">
            Kdo je {PROFILE.name}?
          </h1>
          <p className="mt-8 max-w-[52ch] text-pretty text-[clamp(1.25rem,2.2vw,1.75rem)] leading-[1.45]">
            {BIO.short}
          </p>
        </header>

        <section aria-labelledby="zivotopis" className="shell pb-24">
          <h2 id="zivotopis" className="sr-only">
            Profil
          </h2>
          <div className="grid gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <div className="max-w-measure space-y-6">
              {BIO.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="soft text-pretty text-lg leading-[1.75]">
                  {p}
                </p>
              ))}
            </div>

            <dl>
              {BIO.facts.map((row) => (
                <div
                  key={row.k}
                  className="rule grid grid-cols-[8.5rem_minmax(0,1fr)] gap-4 border-t py-3.5 last:border-b"
                >
                  <dt className="soft">{row.k}</dt>
                  <dd className="font-semibold">{row.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="oceneni" className="on-deep bg-neon-deep py-24 text-white">
          <div className="shell">
            <h2 id="oceneni" className={H2}>
              Ocenění
            </h2>
            <AwardList className="mt-10" />

            <h2 id="media" className={`mt-24 ${H2}`}>
              Psali o nás
            </h2>
            <p className="lead mt-4">
              Články o projektu Hope To See, kde měl Matyáš Mlnařík na starosti
              hardware a firmware.
            </p>
            <Press className="mt-10" />
          </div>
        </section>

        <section aria-labelledby="technologie" className="on-light bg-white py-24 text-night">
          <div className="shell">
            <h2 id="technologie" className={H2}>
              Technologie
            </h2>
            <StackTable className="mt-14" />
          </div>
        </section>

        <section aria-labelledby="otazky" className="shell py-24">
          <h2 id="otazky" className={H2}>
            Otázky a odpovědi
          </h2>
          <dl className="mt-10">
            {FAQ.map((item) => (
              <div
                key={item.q}
                className="rule grid gap-x-16 gap-y-3 border-t py-7 last:border-b lg:grid-cols-2"
              >
                <dt className="text-xl font-semibold leading-snug">{item.q}</dt>
                <dd className="soft max-w-measure leading-[1.7]">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Photos — the only place on the site where they appear. Last on the page
            and toned down: small, black and white and dimmed until hovered. */}
        <section aria-labelledby="fotografie" className="shell pb-24">
          <h2 id="fotografie" className="text-xl font-semibold">
            Fotografie
          </h2>
          <div className="mt-5 grid max-w-lg grid-cols-2 gap-5">
            {PHOTOS.map((photo) => (
              <figure key={photo.src} className="group">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 640px) 250px, 50vw"
                    className="object-cover object-top opacity-50 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                  />
                </div>
                <figcaption className="soft mt-2 text-[15px] leading-relaxed">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </article>
      <Footer />
    </>
  );
}
