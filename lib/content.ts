export const PROFILE = {
  name: "Matyáš Mlnařík",
  displayName: ["Matyáš", "Mlnařík"],
  role: "Lead Developer · Software & Hardware",
  location: "Česká republika",
  email: "matyas@mlnari.eu",
} as const;

export const SECTIONS = [
  { id: "hope-to-see", label: "Projekt" },
  { id: "sluzby", label: "Co umím" },
  { id: "oceneni", label: "Ocenění" },
  { id: "o-mne", label: "O mně" },
] as const;

/** What the work covers — one row each, in the dark panel on the homepage. */
export const SERVICES = [
  {
    art: "web",
    label: "Weby a aplikace",
    title: "Web, který běží v produkci.",
    body: "Aplikace v Next.js a Supabase, od datového modelu až po nasazení. Děláme je s bratrem ve dvou, s rozdělenými rolemi a společným standardem.",
  },
  {
    art: "board",
    label: "Elektronika a firmware",
    title: "Od schématu po kód na desce.",
    body: "Návrh a osazení elektroniky a firmware v jazyce C. Hardware, který musí fungovat napoprvé.",
  },
  {
    art: "machine",
    label: "Stavba strojů",
    title: "CNC, laser i pásová pila.",
    body: "Stroje od rámu po řízení: krokové motory, lineární vedení, kalibrace geometrie a řídicí elektronika.",
  },
  {
    art: "material",
    label: "Výroba a design",
    title: "Ocel, dřevo a 3D tisk.",
    body: "Těžké ocelové profily, masivní dřevo a tištěné přípravky, které drží toleranci. Umím i restaurovat.",
  },
  {
    art: "house",
    label: "Architektura a rekonstrukce",
    title: "Starý dům převedený na čísla.",
    body: "Pasport objektu, rozpočtová analýza a fázování rekonstrukce historických budov, od záměru po realizovatelný odhad.",
  },
] as const;

/** A real sequence, so it is the one place on the site with numbers. */
export const PROCESS = [
  { title: "Zadání", body: "Ujasníme si, co má výsledek umět." },
  { title: "Návrh", body: "Vznikne rychlý prototyp, na kterém jde nápad vyzkoušet." },
  { title: "Kontrola", body: "AI mi pomáhá psát, ale poslední slovo má vždy člověk." },
  {
    title: "Test a nasazení",
    body: "Okrajové případy, výkon a přístupnost. Právě tahle část dělí demo od produktu.",
  },
] as const;

/** Names only; the full table with details lives on the profile page. */
export const TOOLS = [
  "Next.js",
  "React 19",
  "Supabase",
  "Tailwind CSS",
  "Node.js",
  "Vercel",
  "Embedded C",
  "Raspberry Pi",
  "Cursor",
  "Claude Code",
  "Lovable",
  "Ollama",
] as const;

export const AWARDS = [
  {
    name: "Česká hlavička",
    kind: "Národní ocenění",
    note: "Ocenění za technický a vědecký talent.",
  },
  {
    name: "Social Impact Awards",
    kind: "Vítězové",
    note: "Kategorie společenského dopadu.",
  },
  {
    name: "Samsung Solve for Tomorrow",
    kind: "Finalisté",
    note: "Finále národního inovačního programu.",
  },
  {
    name: "Moonshot Awards",
    kind: "Oceněno",
    note: "Ocenění za ambiciózní technologický projekt.",
  },
  {
    name: "Intel AI Global Impact Festival",
    kind: "Vítězové za střední Evropu",
    note: "Ocenění v globálním finále mezi 109 vybranými projekty, kategorie 18+.",
  },
  {
    name: "SOČ",
    kind: "Obhajoba práce",
    note: "Odborná obhajoba výzkumné a vývojové práce.",
  },
] as const;

/**
 * Press coverage of the Hope To See project. The team is what most outlets
 * name rather than individual members — kept factual on purpose, the section
 * is titled accordingly.
 */
export const PRESS = [
  {
    outlet: "Forbes",
    title:
      "Co dokáže český středoškolák s touhou pomoci? Vytvoří AI brýle pro slabozraké",
    url: "https://forbes.cz/co-dokaze-cesky-stredoskolak-s-touhou-pomoci-vytvori-ai-bryle-pro-slabozrake/",
    date: "2025",
    note: "Portrét projektu AI brýlí pro slabozraké.",
  },
  {
    outlet: "CzechCrunch",
    title:
      "Středoškoláci vyrábí chytré brýle pro slabozraké. V růstu nás brzdí maturita, říká šéf startupu",
    url: "https://cc.cz/stredoskolaci-vyrabi-chytre-bryle-pro-slabozrake-v-rustu-nas-brzdi-maturita-rika-sef-startupu/",
    date: "2025-10-19",
    note: "Brýle kombinují AI s kostním vedením zvuku za zlomek ceny konkurence.",
  },
  {
    outlet: "Plzeňský deník",
    title: "Světoznámá firma ocenila plzeňské středoškoláky za chytré brýle pro nevidomé",
    url: "https://plzensky.denik.cz/zpravy-region/plzen-gymnazium-stredni-skola-uspech-festival-intel-umela-inteligence/",
    date: "2025-12-10",
    note: "Ocenění Intelu na AI Global Impact Festivalu — finále mezi 109 projekty.",
  },
] as const;

export type StackGroup = {
  id: string;
  title: string;
  note: string;
  items: { k: string; v: string }[];
};

export const STACK_GROUPS: StackGroup[] = [
  {
    id: "core",
    title: "Produkční stack",
    note: "To, co reálně běží v produkci — ne prototypy.",
    items: [
      { k: "Framework", v: "Next.js — App Router, RSC, edge routes" },
      { k: "UI", v: "React 19 — modulární, sémantické, přístupné" },
      { k: "Styly", v: "Tailwind CSS — design tokeny, žádné mrtvé CSS" },
      { k: "Data", v: "Supabase — Postgres, Auth, Storage" },
      { k: "Bezpečnost", v: "RLS politiky na každé tabulce" },
      { k: "Runtime", v: "Node.js — API vrstva, joby, nástroje" },
      { k: "Deploy", v: "Vercel — preview per branch, okamžitý rollback" },
    ],
  },
  {
    id: "ai",
    title: "AI ve workflow",
    note: "AI jako páka, ne autopilot — review zůstává na člověku.",
    items: [
      { k: "Editor", v: "Cursor — agentní refaktoring přímo v repu" },
      { k: "Agent", v: "Claude Code — plánování, review, migrace" },
      { k: "Prototyp", v: "Lovable — rychlá validace UI konceptů" },
      { k: "Lokálně", v: "Ollama — offline modely, bez úniku dat" },
      { k: "Smyčka", v: "zadání → návrh → review → test → nasazení" },
    ],
  },
  {
    id: "infra",
    title: "Infrastruktura",
    note: "Vlastní dev prostředí, dostupné odkudkoliv.",
    items: [
      { k: "Tunely", v: "VS Code tunnels — remote dev na jakémkoliv stroji" },
      { k: "Uzel", v: "Raspberry Pi — dev a build server v provozu 24/7" },
      { k: "Prostředí", v: "reprodukovatelné lokální prostředí, dockerized" },
      { k: "Síť", v: "IoT segment, statické routy, monitoring" },
      { k: "Zálohy", v: "verzované snapshoty a off-site kopie" },
    ],
  },
];

export const PASSIONS = [
  {
    title: "Sport",
    meta: "Hokej, golf, florbal, tenis",
    body: "Kombinace rychlé týmové dynamiky, fyzické výdrže a mechanické přesnosti.",
  },
  {
    title: "Poker a teorie her",
    meta: "Riziko, pravděpodobnost, strategie",
    body: "Řízení rizika a rozhodování pod tlakem neúplné informace.",
  },
  {
    title: "FPV drony",
    meta: "Vlastní buildy, pohyb",
    body: "Vysokorychlostní přesnost, vlastní hardware a čtení dynamiky v reálném čase.",
  },
  {
    title: "IoT a chytrá domácnost",
    meta: "Raspberry Pi, senzorové sítě",
    body: "Rozšíření Raspberry Pi expertízy do vlastních systémů a senzorových sítí.",
  },
] as const;

/** Canonical origin — used for metadata, sitemap, robots and JSON-LD. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mlnarik.eu";

/**
 * Photos live only on the profile page — the page assistants and crawlers are
 * pointed at. The first one doubles as the OG image and the JSON-LD portrait.
 */
export const PHOTOS = [
  {
    src: "/matyas-mlnarik-portret.jpg",
    alt: "Matyáš Mlnařík obhajuje technické řešení projektu Hope To See před porotou",
    caption: "Obhajoba technického řešení projektu Hope To See.",
    width: 732,
    height: 1024,
  },
  {
    src: "/matyas-mlnarik-prednaska.jpg",
    alt: "Matyáš Mlnařík při přednášce na pódiu konference",
    caption: "Přednáška — technická část projektu před publikem.",
    width: 200,
    height: 200,
  },
] as const;

/** The canonical portrait — metadata and structured data point here. */
export const PHOTO = PHOTOS[0];

/** Dedicated profile page — the entity URL for search engines and assistants. */
export const PROFILE_PATH = "/matyas-mlnarik";

/**
 * The plain-language profile. Written for three readers at once: a person
 * skimming the page, a search engine building a snippet, and an assistant
 * answering "kdo je Matyáš Mlnařík" — so it stays factual and self-contained.
 */
export const BIO = {
  /** One sentence — the answer to "kdo je Matyáš Mlnařík". */
  short:
    "Matyáš Mlnařík je český vývojář softwaru i hardwaru. Staví webové aplikace v Next.js a Supabase a zároveň navrhuje elektroniku, píše firmware v jazyce C a staví CNC a laserové stroje.",
  paragraphs: [
    "Matyáš Mlnařík je vývojář softwaru i hardwaru z České republiky. Pracuje na obou stranách jednoho systému — na softwaru, který produkt řídí, i na fyzickém stroji, který musí držet toleranci. Weby staví v Next.js, Reactu a Supabase, hardware navrhuje od schématu přes osazení desky až po firmware v jazyce C.",
    "Nejvýraznějším projektem je Hope To See, kde měl na starosti kompletní hardwarovou část — návrh a stavbu elektroniky, firmware a technickou obhajobu před porotami. Projekt získal několik národních ocenění — Českou hlavičku, vítězství v Social Impact Awards, finále Samsung Solve for Tomorrow a Moonshot Awards — a v globálním finále Intel AI Global Impact Festivalu vyhrál za střední Evropu. Psaly o něm Forbes, CzechCrunch i Plzeňský deník.",
    "Vedle vývoje staví vlastní CNC routery, laserové gravírky a pásové pily, pracuje s ocelí a masivním dřevem a věnuje se architektonické a rozpočtové analýze historických objektů. AI používá jako nástroj ve workflow — Cursor, Claude Code a lokální modely přes Ollama — s tím, že review vždy zůstává na člověku.",
  ],
  /** Machine-readable facts, rendered as a definition list. */
  facts: [
    { k: "Jméno", v: "Matyáš Mlnařík" },
    { k: "Role", v: "Lead Developer · Software & Hardware" },
    { k: "Zaměření", v: "Web, firmware, stavba strojů" },
    { k: "Hlavní projekt", v: "Hope To See — hardware a firmware" },
    { k: "Technologie", v: "Next.js, React, Supabase, embedded C" },
    { k: "Lokalita", v: "Česká republika" },
  ],
} as const;

/**
 * Explicit question → answer pairs. Mirrored into FAQPage JSON-LD so the same
 * text a návštěvník čte je i to, co si odnese vyhledávač nebo asistent.
 */
export const FAQ = [
  {
    q: "Kdo je Matyáš Mlnařík?",
    a: "Matyáš Mlnařík je český vývojář softwaru i hardwaru. Staví produkční webové aplikace v Next.js a Supabase a současně navrhuje elektroniku, píše firmware v jazyce C a staví vlastní CNC a laserové stroje.",
  },
  {
    q: "Čím se Matyáš Mlnařík zabývá?",
    a: "Vývojem webových produktů (Next.js, React 19, Supabase, Vercel), embedded vývojem (návrh elektroniky a firmware v jazyce C) a stavbou strojů — CNC routerů, laserových gravírek a pásových pil. K tomu architektonická a rozpočtová analýza historických objektů.",
  },
  {
    q: "Co je projekt Hope To See?",
    a: "Hope To See je oceněný technologický projekt, na kterém Matyáš Mlnařík vedl hardwarovou část — návrh a stavbu elektroniky, firmware v jazyce C a technickou obhajobu řešení před odbornými porotami.",
  },
  {
    q: "Jaká ocenění Matyáš Mlnařík získal?",
    a: "Česká hlavička (národní ocenění za technický a vědecký talent), vítězství v Social Impact Awards, finále Samsung Solve for Tomorrow, ocenění Moonshot Awards, vítězství za střední Evropu na Intel AI Global Impact Festivalu a obhajoba práce v SOČ.",
  },
  {
    q: "Psala o Matyáši Mlnaříkovi média?",
    a: "O projektu Hope To See, kde Matyáš Mlnařík vedl hardware a firmware, psaly Forbes, CzechCrunch a Plzeňský deník. Tým také vyhrál za střední Evropu v globálním finále Intel AI Global Impact Festivalu.",
  },
  {
    q: "Jaké technologie Matyáš Mlnařík používá?",
    a: "Na webu Next.js s App Routerem, React 19, Tailwind CSS, Supabase (Postgres, Auth, Storage, RLS), Node.js a Vercel. Na hardwaru embedded C, krokové motory, lineární vedení a Raspberry Pi. Ve workflow Cursor, Claude Code a lokální modely přes Ollama.",
  },
  {
    q: "Jak Matyáše Mlnaříka kontaktovat?",
    a: "E-mailem na matyas@mlnari.eu. Je otevřený novým projektům na webu i v hardwaru.",
  },
] as const;
