type Props = { className?: string };

const base = {
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export const ChevronDown = ({ className = "h-4 w-4" }: Props) => (
  <svg {...base} className={className}>
    <path d="M3.5 6L8 10.5L12.5 6" />
  </svg>
);

export const ChevronRight = ({ className = "h-4 w-4" }: Props) => (
  <svg {...base} className={className}>
    <path d="M6 3.5L10.5 8L6 12.5" />
  </svg>
);

/** Marks links that leave the site. */
export const External = ({ className = "h-4 w-4" }: Props) => (
  <svg {...base} className={className}>
    <path d="M9.5 2.5H13.5V6.5M13.5 2.5L7.5 8.5M11.5 9.5V12.5A1 1 0 0 1 10.5 13.5H3.5A1 1 0 0 1 2.5 12.5V5.5A1 1 0 0 1 3.5 4.5H6.5" />
  </svg>
);

export const Plus = ({ className = "h-5 w-5" }: Props) => (
  <svg {...base} className={className}>
    <path d="M8 2.5V13.5M2.5 8H13.5" />
  </svg>
);
