import { MARK, MARK_VIEWBOX } from "@/lib/logo";

type Props = {
  /** The background the mark sits on. */
  tone?: "dark" | "light";
  className?: string;
  style?: React.CSSProperties;
};

/** The M² mark as SVG. Works in the page and inside ImageResponse. */
export default function LogoMark({ tone = "dark", className, style }: Props) {
  const [square, letter] = tone === "dark" ? ["#FFFFFF", "#08090C"] : ["#08090C", "#FFFFFF"];
  return (
    <svg viewBox={MARK_VIEWBOX} aria-hidden className={className} style={style}>
      <path d={MARK.square} fill={square} />
      <path d={MARK.corner} fill="#00A3FF" />
      <path d={MARK.m} fill={letter} />
      <path d={MARK.exponent} fill="#08090C" />
    </svg>
  );
}
