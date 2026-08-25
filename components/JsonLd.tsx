import {
  AWARDS,
  BIO,
  FAQ,
  PHOTOS,
  PRESS,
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
 * Schema.org graphs, split per page: markup only ships where the matching
 * content is actually visible, which is what search engines require.
 */
function Graph({ nodes }: { nodes: unknown[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }),
      }}
    />
  );
}

/** Site-wide: who the person is, the project, and the coverage of it. */
export default function JsonLd() {
  return (
    <Graph
      nodes={[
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
          memberOf: { "@id": `${SITE_URL}/#hopetosee` },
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
          "@type": "Organization",
          "@id": `${SITE_URL}/#hopetosee`,
          name: "Hope To See",
          description:
            "Chytré brýle pro slabozraké — oceněný technologický projekt. Matyáš Mlnařík vedl hardware a firmware.",
          member: { "@id": `${SITE_URL}/#person` },
          subjectOf: PRESS.map((item) => ({ "@id": item.url })),
        },
        /* The articles cover the project and the team; only mark what they
           actually name, and let memberOf carry the link to the person. */
        ...PRESS.map((item) => ({
          "@type": "NewsArticle",
          "@id": item.url,
          url: item.url,
          headline: item.title,
          datePublished: item.date,
          inLanguage: "cs-CZ",
          about: { "@id": `${SITE_URL}/#hopetosee` },
          publisher: { "@type": "Organization", name: item.outlet },
        })),
      ]}
    />
  );
}

/** Homepage only. */
export function HomeJsonLd() {
  return (
    <Graph
      nodes={[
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
      ]}
    />
  );
}

/** Profile page only — the bio, photos and Q&A live there, so the markup does too. */
export function ProfileJsonLd() {
  return (
    <Graph
      nodes={[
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
          "@id": `${PROFILE_URL}/#faq`,
          isPartOf: { "@id": `${PROFILE_URL}/#profilepage` },
          mainEntity: FAQ.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        },
      ]}
    />
  );
}
