type Props = { className?: string };

/** Small Czech flag — 3:2, drawn rather than shipped as an image asset. */
export default function CzechFlag({ className }: Props) {
  return (
    <svg
      viewBox="0 0 30 20"
      role="img"
      aria-label="Česká republika"
      className={className}
    >
      <rect width="30" height="10" fill="#fff" />
      <rect y="10" width="30" height="10" fill="#d7141a" />
      <path d="M0 0l15 10L0 20z" fill="#11457e" />
    </svg>
  );
}
