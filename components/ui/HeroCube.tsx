import { FACE, FACE_COLOR, GLYPH, MARK_VIEWBOX } from "@/lib/logo";

/**
 * The logo as a built object: its three faces slide together once on load and
 * come apart slightly under the pointer.
 */
export default function HeroCube({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox={MARK_VIEWBOX} className={`cube overflow-visible ${className}`}>
      <g className="cube-face [--dx:-26px] [--dy:15px]">
        <path d={FACE.left} fill={FACE_COLOR.left} />
        <path {...GLYPH.m} />
      </g>
      <g className="cube-face [--dx:26px] [--dy:15px]">
        <path d={FACE.right} fill={FACE_COLOR.right} />
        <path {...GLYPH.exponent} />
      </g>
      <g className="cube-face [--dx:0px] [--dy:-30px]">
        <path d={FACE.top} fill={FACE_COLOR.top} />
      </g>
    </svg>
  );
}
