import { FACE } from "@/lib/logo";

export type Face = keyof typeof FACE;

/** A small cube with one face filled in: which of the three disciplines this is. */
export default function FaceCube({ face, className = "" }: { face: Face; className?: string }) {
  return (
    <svg aria-hidden viewBox="-4 -4 128 138" className={className}>
      {(Object.keys(FACE) as Face[]).map((f) => (
        <path
          key={f}
          d={FACE[f]}
          fill={f === face ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="6"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}
