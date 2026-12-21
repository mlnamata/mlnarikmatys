# mlnarikmatyas

Osobní portfolio — **Matyáš Mlnařík**, Lead Developer · Software & Hardware.
Sportovně-plakátový one-pager: černá plocha, neonově modrý akcent, těžká
verzálková typografie, běžící pásky a jedna světlá sekce pro kontrast.

## Stack

| Vrstva     | Technologie                        |
| ---------- | ---------------------------------- |
| Framework  | Next.js 15 (App Router) + React 19 |
| Styling    | Tailwind CSS 3.4                   |
| Animace    | Framer Motion 12                   |
| Scroll     | Lenis                              |
| Typografie | Anton (display), Inter (text)      |
| Jazyk      | TypeScript (strict)                |

## Spuštění

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # produkční build
npm start        # produkční server
```

## Struktura

```
app/
  layout.tsx        fonty, metadata, globální vrstvy (scroll, nav)
  page.tsx          složení sekcí
  globals.css       design tokeny, .shell / .display / .eyebrow / .lead
components/
  Hero.tsx          jméno, pozice, tři oblasti práce
  HopeToSee.tsx     hlavní projekt + seznam ocenění
  TechStack.tsx     tři skupiny stacku ve sloupcích
  Hardware.tsx      stroje, výroba, analýza objektů
  Mindset.tsx       manifest, tým, záliby
  Footer.tsx        kontakt
  Capabilities.tsx  tři bloky pod první páskou (web / firmware / stroje)
  Nav.tsx           fixní lišta, aktivní sekce (IntersectionObserver)
  SmoothScroll.tsx  Lenis + plynulé kotvy
  ui/               Reveal, SectionHeader, AwardBadge, Marquee
lib/
  content.ts        veškerý obsah na jednom místě (texty, ocenění, stack, data objektů)
```

## Editace obsahu

Texty, ocenění, položky stacku i data objektů žijí v [lib/content.ts](lib/content.ts).
Komponenty z něj jen čtou — přidání ocenění nebo řádku ve stacku nevyžaduje zásah do JSX.

## Poznámky k designu

- **Barvy**: `night` (pozadí), `carbon` (karty), `chalk` (text i světlá sekce),
  `smoke` (sekundární text), `neon` (#00A3FF — akcent). Neon funguje jako text
  na černé i jako podklad s černým textem (pásky, tlačítka, hover karet).
- **Typografie**: nadpisy Anton verzálkami, text Inter. Jméno v heru je sázené
  podle **naměřené šířky glyfů** (`min((100vw-96px)/6.72, 194px, 27svh)`), takže
  na desktopu vyplní jeden řádek přes celou šířku a na mobilu se zlomí na dva.
  Anton má vysokou diakritiku — proto `leading-[1.14]`, jinak Ř/Í kolidují.
- **Komponenty**: `.card` / `.card-flip` (hover překlopí kartu do neonu),
  `.btn-neon` / `.btn-outline`, `.pill`, `.stroke-text` (obtažená čísla sekcí).
- **Rytmus sekcí**: hero → neonová páska → tři bloky → projekt → **světlá**
  sekce Stack → hardware → tichá páska → přístup → patička.
- **Pohyb**: fade-up (Reveal), běžící pásky, pill v navigaci (`layoutId`)
  a progress lišta scrollu. Žádný vlastní kurzor, žádné deformace při scrollu.
- **prefers-reduced-motion**: vypíná Lenis i CSS animace.
- **Navigace**: na telefonu se lišta scrolluje vodorovně, wordmark se skrývá.
