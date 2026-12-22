/**
 * The m² mark: a rounded lowercase m with its exponent, in white on a squircle
 * filled with the brand's blue gradient. One source of truth for the header,
 * the favicons and the share card. Drawn on a 100×100 grid.
 */
export const MARK_VIEWBOX = "0 0 100 100";

export const MARK = {
  /** The squircle tile. */
  tile: "M50 4c34 0 46 12 46 46s-12 46-46 46S4 84 4 50 16 4 50 4z",
  /** The m: two arches on a shared stem, the left stem rising a touch higher. */
  m: "M26 72V48a11 11 0 0 1 22 0v24M48 48a11 11 0 0 1 22 0v24M26 72V38",
  /** The exponent 2. */
  exponent: "M71 25.5c.6-2.6 2.6-4.2 5.2-4.2 2.8 0 4.8 1.9 4.8 4.4 0 2-1 3.4-2.8 4.9L71 37h10.5",
} as const;

/** Light → brand neon → deep blue, top-left to bottom-right. */
export const MARK_GRADIENT = ["#5CC8FF", "#00A3FF", "#0057FF"] as const;
export const MARK_INK = "#FFFFFF";
