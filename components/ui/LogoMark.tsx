import { MARK, MARK_GRADIENT, MARK_INK, MARK_VIEWBOX } from "@/lib/logo";

type Props = {
  /** Draw the gradient squircle behind the glyph. Off when the caller paints its own tile. */
  tile?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

/** The m² mark as SVG. Works in the page and inside ImageResponse. */
export default function LogoMark({ tile = true, className, style }: Props) {
  return (
    <svg viewBox={MARK_VIEWBOX} fill="none" aria-hidden className={className} style={style}>
      {tile ? (
        <defs>
          {/* Identical definitions everywhere, so repeating the id is harmless.
              No fragment here: ImageResponse cannot render one inside an svg. */}
          <linearGradient id="m2-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={MARK_GRADIENT[0]} />
            <stop offset="0.55" stopColor={MARK_GRADIENT[1]} />
            <stop offset="1" stopColor={MARK_GRADIENT[2]} />
          </linearGradient>
        </defs>
      ) : null}
      {tile ? <path d={MARK.tile} fill="url(#m2-gradient)" /> : null}
      <path d={MARK.m} stroke={MARK_INK} strokeWidth="9" strokeLinecap="round" />
      <path
        d={MARK.exponent}
        stroke={MARK_INK}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
