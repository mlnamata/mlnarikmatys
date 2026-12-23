import { FACE, FACE_COLOR, GLYPH, MARK_VIEWBOX } from "@/lib/logo";

type Props = { className?: string; style?: React.CSSProperties };

/** The M² cube as SVG. Works in the page and inside ImageResponse. */
export default function LogoMark({ className, style }: Props) {
  /* The hairline stroke closes the anti-aliasing seams between the faces. */
  return (
    <svg viewBox={MARK_VIEWBOX} aria-hidden className={className} style={style}>
      <path d={FACE.left} fill={FACE_COLOR.left} stroke={FACE_COLOR.left} strokeWidth="0.5" />
      <path d={FACE.right} fill={FACE_COLOR.right} stroke={FACE_COLOR.right} strokeWidth="0.5" />
      <path d={FACE.top} fill={FACE_COLOR.top} />
      <path {...GLYPH.m} />
      <path {...GLYPH.exponent} />
    </svg>
  );
}
