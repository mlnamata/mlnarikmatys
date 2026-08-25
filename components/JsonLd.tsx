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

const PROFILE_URL = `${SITE_URL}${PROFILE_PATH}`;

const images = PHOTOS.map((photo) => ({
  "@type": "ImageObject",
  url: `${SITE_URL}${photo.src}`,
  width: photo.width,
  height: photo.height,
  caption: photo.caption,
  representativeOfPage: photo === PHOTOS[0],
}));

/**
 * Schema.org payloads. Person answers "who", FAQPage answers the literal
 * questions, WebSite ties them to the domain — all three in one graph so a
 * crawler resolves them together.
 */
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PROFILE.name,
      alternateName: ["Matyas Mlnarik", "Mlnařík Matyáš"],
      givenName: "Matyáš",
      familyName: "Mlnařík",
      jobTitle: PROFILE.role,
      description: BIO.short,
      disambiguatingDescription: BIO.paragraphs[0],
      email: `mailto:${PROFILE.email}`,
      url: SITE_URL,
      image: images,
      nationality: { "@type": "Country", name: "Česká republika" },
      address: { "@type": "PostalAddress", addressCountry: "CZ" },
      knowsLanguage: ["cs", "en"],
      knowsAbout: [
        "Next.js",
        "React",
        "Supabase",
        "Embedded C",
        "Firmware",
        "Návrh elektroniky",
        "CNC",
        "Laserové gravírování",
        "Raspberry Pi",
        "IoT",
        "AI-driven workflow",
        ...STACK_GROUPS.map((g) => g.title),
      ],
      award: AWARDS.map((a) => `${a.name} — ${a.kind}`),
      worksFor: {
        "@type": "Organization",
        name: "Hope To See",
        description:
          "Oceněný technologický projekt — Matyáš Mlnařík vedl hardware a firmware.",
      },
      mainEntityOfPage: { "@id": `${PROFILE_URL}/#profilepage` },
      subjectOf: { "@id": `${PROFILE_URL}/#profilepage` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${PROFILE.name} — ${PROFILE.role}`,
      inLanguage: "cs-CZ",
      about: { "@id": `${SITE_URL}/#person` },
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: `${PROFILE.name} — ${PROFILE.role}`,
      description: BIO.short,
      inLanguage: "cs-CZ",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${PROFILE_URL}/#profilepage`,
      url: PROFILE_URL,
      name: `Kdo je ${PROFILE.name}?`,
      description: BIO.short,
      inLanguage: "cs-CZ",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
      primaryImageOfPage: images[0],
      image: images,
      dateModified: new Date().toISOString().slice(0, 10),
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      isPartOf: { "@id": `${PROFILE_URL}/#profilepage` },
      mainEntity: FAQ.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
