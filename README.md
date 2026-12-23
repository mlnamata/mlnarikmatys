# mlnarikmatyas

Osobní portfolio — **Matyáš Mlnařík**, Lead Developer · Software & Hardware.
Světlý one-pager s velkým těsným písmem, zaoblenými tmavými plochami a plovoucím
menu. Vizuální znak je mocnina z loga M²: modrý čtvereček u nadpisu říká, kolik
položek sekce má.

## Stack

| Vrstva     | Technologie                        |
| ---------- | ---------------------------------- |
| Framework  | Next.js 15 (App Router) + React 19 |
| Styling    | Tailwind CSS 3.4                   |
| Scroll     | Lenis                              |
| Typografie | Host Grotesk                       |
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
  globals.css       design tokeny, .shell / .title / .soft / .rule, tlačítka
components/
  Hero.tsx          hlavní věta a interaktivní fréza
  Stats.tsx         výsledky v jedné větě
  HopeToSee.tsx     hlavní projekt a články
  Services.tsx      co umím + jak pracuju (tmavý panel)
  Awards.tsx        ocenění v posuvné řadě
  About.tsx         o mně, záliby, nástroje
  Footer.tsx        kontakt
  Nav.tsx           menu, po odscrollování se smrští do pilulky
  SmoothScroll.tsx  Lenis + plynulé kotvy
  ui/               LogoMark, Router (fréza), Heading, ServiceArt, AwardList, StackTable, Icons
lib/
  logo.ts           tvary loga (hlavička, ikony, náhledy pro sdílení)
  content.ts        obsah (služby, postup, ocenění, články, stack, profil)
```

## Editace obsahu

Texty, ocenění, položky stacku i data objektů žijí v [lib/content.ts](lib/content.ts).
Komponenty z něj jen čtou — přidání ocenění nebo řádku ve stacku nevyžaduje zásah do JSX.

## Poznámky k designu

- **Barvy**: `chalk` pozadí, `night` text a tmavé panely, `neon` #00A3FF hlavní akcent,
  `neon-deep` #0057FF odkazy a plochy. Neon na světlém pozadí nemá kontrast pro text.
- **Logo**: na tmavém podkladu bílý čtverec (`tone="dark"`), na světlém černý (`tone="light"`).
- **Mocnina**: `<Heading count={n}>` přidá k nadpisu čtvereček s počtem položek.
- **Barva podle plochy**: `.soft` a `.rule` se odvozují z `currentColor`, takže stejný
  seznam funguje na světlém i tmavém podkladu.
- **Fotky** jsou jen dole na profilu, malé a tlumené.
- **prefers-reduced-motion**: vypíná Lenis, přechody i pojezd frézy.
