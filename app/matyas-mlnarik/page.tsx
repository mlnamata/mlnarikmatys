import type { Metadata } from "next";
import Image from "next/image";
import {
  AWARDS,
  BIO,
  FAQ,
  PHOTOS,
  PRESS,
  PROFILE,
  PROFILE_PATH,
  SITE_URL,
} from "@/lib/content";
import Footer from "@/components/Footer";
import Press from "@/components/Press";
import { ProfileJsonLd } from "@/components/JsonLd";
import Heading from "@/components/ui/Heading";
import { Plus } from "@/components/ui/Icons";
import AwardList from "@/components/ui/AwardList";
import StackTable from "@/components/ui/StackTable";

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
      <article className="pt-32 lg:pt-44">
        <header className="shell pb-16 lg:pb-24">
          <Heading as="h1" className="max-w-[12em] text-[clamp(2.85rem,8vw,7.25rem)]">
            {TITLE}
          </Heading>
          <p className="soft mt-8 max-w-[44rem] text-pretty text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
            {BIO.short}
          </p>
        </header>

        <section
          aria-label="Profil"
          className="shell grid gap-x-16 gap-y-12 pb-24 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:pb-36"
        >
          <div className="soft max-w-[40rem] space-y-6">
            {BIO.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="text-pretty text-lg leading-[1.7]">
                {p}
              </p>
            ))}
          </div>
          <dl className="self-start rounded-[1.75rem] bg-white px-7 py-3">
            {BIO.facts.map((row) => (
              <div key={row.k} className="rule border-b py-4 last:border-b-0">
                <dt className="soft text-[15px]">{row.k}</dt>
                <dd className="mt-0.5 text-lg font-semibold tracking-[-0.01em]">{row.v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="oceneni" className="shell pb-24 lg:pb-36">
          <Heading id="oceneni" count={AWARDS.length}>
            Ocenění.
          </Heading>
          <AwardList className="mt-12" />
        </section>

        <section aria-labelledby="media" className="shell pb-24 lg:pb-36">
          <Heading id="media" count={PRESS.length}>
            Psali o nás.
          </Heading>
          <p className="soft mt-5 max-w-[38rem] text-lg leading-relaxed">
            Články o projektu Hope To See, kde měl Matyáš Mlnařík na starosti hardware a
            firmware.
          </p>
          <Press className="mt-10" />
        </section>

        <section
          aria-labelledby="technologie"
          className="on-dark rounded-[2rem] bg-night py-24 text-chalk md:rounded-[3.5rem] lg:py-36"
        >
          <div className="shell">
            <Heading id="technologie">Technologie.</Heading>
            <StackTable className="mt-16" />
          </div>
        </section>

        <section
          aria-labelledby="otazky"
          className="shell grid gap-x-12 gap-y-10 py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:py-36"
        >
          <Heading id="otazky">Otázky.</Heading>
          <div className="rule border-t">
            {FAQ.map((item, i) => (
              <details key={item.q} open={i === 0} className="group rule border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-semibold leading-snug tracking-[-0.02em] sm:text-2xl [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <Plus className="h-5 w-5 shrink-0 text-neon-deep transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="soft max-w-[42rem] pb-7 text-pretty text-lg leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Photos — the only place on the site where they appear. Last on the page
            and toned down: small, black and white and faded until hovered. */}
        <section aria-labelledby="fotografie" className="shell pb-28 lg:pb-40">
          <h2 id="fotografie" className="soft text-lg sm:text-xl">
            Fotografie.
          </h2>
          <div className="mt-5 grid max-w-lg grid-cols-2 gap-6">
            {PHOTOS.map((photo) => (
              <figure key={photo.src} className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 640px) 250px, 50vw"
                    className="object-cover object-top opacity-60 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                  />
                </div>
                <figcaption className="soft mt-3 text-[15px] leading-relaxed">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </article>
      <Footer />
    </>
  );
}
