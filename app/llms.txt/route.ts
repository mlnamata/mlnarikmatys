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

export const dynamic = "force-static";

/**
 * /llms.txt — the whole profile as plain text, for assistants that fetch a
 * page instead of parsing it. Same facts as the rendered section, no markup
 * to wade through.
 */
export function GET() {
  const body = [
    `# ${PROFILE.name}`,
    "",
    `> ${BIO.short}`,
    "",
    "## Základní údaje",
    ...BIO.facts.map((f) => `- ${f.k}: ${f.v}`),
    `- E-mail: ${PROFILE.email}`,
    `- Web: ${SITE_URL}`,
    `- Profil: ${SITE_URL}${PROFILE_PATH}`,
    "",
    "## Fotografie",
    ...PHOTOS.map((ph) => `- ${SITE_URL}${ph.src} — ${ph.alt}`),
    "",
    "## Profil",
    ...BIO.paragraphs.flatMap((p) => [p, ""]),
    "## Ocenění",
    ...AWARDS.map((a) => `- ${a.name} (${a.kind}) — ${a.note}`),
    "",
    "## Média o projektu Hope To See",
    ...PRESS.map((a) => `- ${a.outlet} (${a.date}): ${a.title} — ${a.url}`),
    "",
    "## Technologie",
    ...STACK_GROUPS.flatMap((g) => [
      `### ${g.title}`,
      ...g.items.map((i) => `- ${i.k}: ${i.v}`),
      "",
    ]),
    "## Otázky a odpovědi",
    ...FAQ.flatMap((f) => [`### ${f.q}`, f.a, ""]),
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
