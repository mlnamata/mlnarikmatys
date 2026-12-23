import type { SERVICES } from "@/lib/content";

export type Art = (typeof SERVICES)[number]["art"];

const FAINT = "rgba(255,255,255,0.28)";
const line = { fill: "none", strokeWidth: 4, strokeLinejoin: "round", strokeLinecap: "round" } as const;

/** Small drawings for the service rows: white, faint white and one blue part each. */
const ART: Record<Art, React.ReactNode> = {
  web: (
    <>
      <rect x="40" y="30" width="140" height="80" rx="8" {...line} stroke={FAINT} />
      <path d="M40 48H180" {...line} stroke={FAINT} />
      <rect x="54" y="62" width="62" height="34" rx="3" fill="#fff" />
      <path d="M130 66H166M130 79H156" {...line} stroke="#fff" />
      <rect x="130" y="88" width="24" height="9" rx="4.5" fill="#00A3FF" />
    </>
  ),
  board: (
    <>
      <path
        d="M84 50H56V32M84 70H40M84 90H56V108M136 50H164V32M136 70H180M136 90H164V108"
        {...line}
        stroke={FAINT}
      />
      <rect x="84" y="40" width="52" height="60" rx="5" fill="#fff" />
      <circle cx="96" cy="52" r="4" fill="#08090C" />
      <circle cx="180" cy="70" r="7" fill="#00A3FF" />
      <circle cx="40" cy="70" r="5" fill="#fff" />
    </>
  ),
  machine: (
    <>
      <path d="M44 110V38H176V110" {...line} stroke={FAINT} />
      <path d="M34 110H186" {...line} stroke="#fff" />
      <rect x="98" y="28" width="30" height="34" rx="4" fill="#fff" />
      <path d="M113 62V82" {...line} stroke="#fff" />
      <rect x="70" y="86" width="80" height="22" fill="#00A3FF" />
    </>
  ),
  material: (
    <>
      <path d="M50 34H98V46H81V94H98V106H50V94H67V46H50Z" fill="#fff" />
      <rect x="118" y="34" width="52" height="72" rx="3" {...line} stroke={FAINT} />
      <path d="M130 34C140 58 124 80 134 106M150 34C158 60 146 82 154 106" {...line} stroke="#00A3FF" />
    </>
  ),
  house: (
    <>
      <path d="M54 108V62L96 32L138 62V108Z" {...line} stroke="#fff" />
      <path d="M86 108V82H106V108" {...line} stroke="#fff" />
      <path d="M160 32V108M152 32H168M152 108H168" {...line} stroke="#00A3FF" />
      <path d="M54 122H138" {...line} stroke={FAINT} />
    </>
  ),
};

export default function ServiceArt({ art }: { art: Art }) {
  return (
    <svg
      viewBox="0 0 220 140"
      aria-hidden
      className="w-40 rounded-2xl bg-white/[0.08] lg:w-full"
    >
      {ART[art]}
    </svg>
  );
}
