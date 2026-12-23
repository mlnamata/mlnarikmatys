/**
 * The M² mark: an isometric cube with the M on its left face and the exponent
 * raised on the right one. One source of truth for the header, the favicons,
 * the share cards and the cube in the hero.
 */
export const MARK_VIEWBOX = "0 0 120 130";

/** The cube's colours. The page's three disciplines use the same ones. */
export const FACE_COLOR = { top: "#FFFFFF", left: "#0057FF", right: "#00A3FF" } as const;

export const FACE = {
  top: "M60 0L120 30L60 60L0 30Z",
  left: "M0 30L60 60V130L0 100Z",
  right: "M120 30L60 60V130L120 100Z",
} as const;

export const GLYPH = {
  m: {
    d: "M26.11 66L14 66L14 14L32.38 14L43.06 41.42L44.49 41.42L55.10 14L73.84 14L73.84 66L60.73 66L60.73 21.62L62.79 21.76L49.40 55.53L37.36 55.53L23.90 21.76L26.11 21.62L26.11 66Z",
    transform: "matrix(.72 .36 0 .9 2 36)",
    fill: "#FFFFFF",
  },
  exponent: {
    d: "M47.62 42L26.40 42L26.40 35.62Q26.40 33.70 27.06 32.25Q27.72 30.79 29.13 29.67Q30.55 28.56 32.82 27.60L32.82 27.60L37.25 25.72Q38.97 25.01 39.74 24.01Q40.52 23.01 40.52 21.49L40.52 21.49Q40.52 20.10 39.58 19.12Q38.65 18.14 36.85 18.14L36.85 18.14Q35.02 18.14 34.10 19.16Q33.18 20.18 33.18 21.89L33.18 21.89L26 21.89Q26 19.02 27.24 16.79Q28.47 14.55 30.89 13.28Q33.30 12 36.85 12L36.85 12Q40.36 12 42.78 13.22Q45.19 14.43 46.45 16.53Q47.70 18.62 47.70 21.26L47.70 21.26L47.70 21.73Q47.70 25.13 45.87 27.32Q44.03 29.51 39.96 31.27L39.96 31.27L35.53 33.14Q34.58 33.54 34.12 34.02Q33.66 34.50 33.66 35.30L33.66 35.30L33.66 36.73L31.94 35.62L47.62 35.62L47.62 42Z",
    transform: "matrix(.8 -.4 0 1 66 62)",
    fill: "#08090C",
  },
} as const;
