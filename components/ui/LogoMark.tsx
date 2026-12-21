import { MARK, MARK_COLORS, MARK_VIEWBOX } from "@/lib/logo";

type Props = {
  /** Colour of the M and its pads. */
  ink?: string;
  /** Fill inside the pads — match the background behind the mark. */
  ground?: string;
  className?: string;
  style?: React.CSSProperties;
};

/** The bare M² mark as SVG. Works in the page and inside ImageResponse. */
export default function LogoMark({
  ink = MARK_COLORS.ink,
  ground = MARK_COLORS.ground,
  className,
  style,
}: Props) {
  return (
    <svg viewBox={MARK_VIEWBOX} fill="none" aria-hidden className={className} style={style}>
      <path
        d={MARK.trace}
        stroke={ink}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {MARK.pads.map((p) => (
        <circle key={p.cx} cx={p.cx} cy={p.cy} r="3.1" fill={ground} stroke={ink} strokeWidth="2.4" />
      ))}
      <path
        d={MARK.exponent}
        stroke={MARK_COLORS.neon}
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
