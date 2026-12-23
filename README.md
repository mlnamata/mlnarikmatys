# mlnarikmatyas

Osobní portfolio — **Matyáš Mlnařík**, Lead Developer · Software & Hardware.
Web vychází z loga M²: izometrické krychle, jejíž tři viditelné stěny odpovídají
třem oborům (web, firmware, stroje) a barví i jejich sekce.

## Stack

| Vrstva     | Technologie                        |
| ---------- | ---------------------------------- |
| Framework  | Next.js 15 (App Router) + React 19 |
| Styling    | Tailwind CSS 3.4                   |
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
  globals.css       design tokeny, .shell / .display / .lead / .soft / .rule
components/
  Hero.tsx          jméno a velká krychle M²
  Capabilities.tsx  tři stěny krychle: web, firmware, stroje
  HopeToSee.tsx     hlavní projekt, ocenění, články
  Stack.tsx         nástroje a infrastruktura
  Hardware.tsx      stroje, výroba, analýza objektů + interaktivní fréza
  Mindset.tsx       přístup, tým, záliby
  Footer.tsx        kontakt
  Nav.tsx           fixní lišta, na telefonu rozbalovací menu
  SmoothScroll.tsx  Lenis + plynulé kotvy
  ui/               LogoMark, HeroCube, FaceCube, Router (fréza), SectionHeader, AwardList, StackTable
lib/
  logo.ts           geometrie a barvy loga (hlavička, ikony, náhledy pro sdílení)
  content.ts        veškerý obsah na jednom místě (texty, ocenění, stack)
```

## Editace obsahu

Texty, ocenění, položky stacku i data objektů žijí v [lib/content.ts](lib/content.ts).
Komponenty z něj jen čtou — přidání ocenění nebo řádku ve stacku nevyžaduje zásah do JSX.

## Poznámky k designu

- **Barvy**: `night` pozadí, `chalk` text, `neon` #00A3FF, `neon-deep` #0057FF.
  Horní stěna (bílá) = web, levá (tmavě modrá) = firmware, pravá (neonová) = stroje.
- **Barva podle sekce**: `.soft` a `.rule` se odvozují z `currentColor`, takže stejný
  seznam funguje na každém podkladu. `.on-blue` / `.on-light` / `.on-deep` / `.on-dark`
  nastavují barvu fokusu a kontrast tlumeného textu.
- **Typografie**: nadpisy Anton verzálkami, text Inter. Anton má vysokou diakritiku,
  proto velké víceřádkové nadpisy potřebují řádkování aspoň 1.2, jinak Ř/Í kolidují.
- **Pohyb**: krychle se složí při načtení, fréza vyřeže M² a pak poslouchá návštěvníka.
- **prefers-reduced-motion**: vypíná Lenis, animace krychle i pojezd frézy.
