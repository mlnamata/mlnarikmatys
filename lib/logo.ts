/**
 * The M² mark, drawn as a circuit trace: the M runs like a PCB track with a
 * solder pad at each foot, the exponent sits in neon. One source of truth for
 * the header, the favicons and the share card.
 */
export const MARK_VIEWBOX = "0 0 48 40";
export const MARK_RATIO = 48 / 40;

export const MARK = {
  trace: "M8 30.5V9.5l13 13 13-13v21",
  pads: [
    { cx: 8, cy: 31 },
    { cx: 34, cy: 31 },
  ],
  exponent: "M38.6 7.6c.4-1.5 1.5-2.4 3-2.4 1.6 0 2.8 1 2.8 2.5 0 1.1-.5 1.9-1.6 2.8l-4.3 3.9h6",
} as const;

export const MARK_COLORS = {
  ink: "#F3F5F9",
  neon: "#00A3FF",
  ground: "#08090C",
} as const;
