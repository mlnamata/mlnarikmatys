type Props = {
  /** Sizing lives with the caller: set a text-* class here. */
  className?: string;
};

/**
 * The mark: M², set in the poster face with the exponent in neon.
 * Sized from the caller's font-size so the exponent always tracks the M.
 */
export default function Logo({ className }: Props) {
  return (
    <span
      role="img"
      aria-label="M²"
      className={`group/logo inline-flex items-start font-display leading-none ${className ?? ""}`}
    >
      <span
        aria-hidden
        className="text-[1.6em] uppercase tracking-tight2 text-chalk transition-colors duration-300 ease-soft group-hover/logo:text-neon"
      >
        M
      </span>
      <span
        aria-hidden
        className="ml-[0.06em] mt-[-0.08em] text-[0.85em] text-neon transition-transform duration-300 ease-soft group-hover/logo:-translate-y-[0.12em]"
      >
        2
      </span>
    </span>
  );
}
