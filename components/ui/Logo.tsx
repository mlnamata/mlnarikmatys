type Props = {
  /** What gets signed — the surname alone in the header, full name elsewhere. */
  text?: string;
  /** The ink swash under the name; drop it in tight spots. */
  flourish?: boolean;
  /** Sizing lives with the caller: set a text-* class here. */
  className?: string;
};

/**
 * The wordmark: the name written out, with a pen swash under it.
 * Sized from the caller's font-size so the swash always tracks the word.
 */
export default function Logo({
  text = "Mlnařík",
  flourish = true,
  className,
}: Props) {
  return (
    <span
      className={`group/logo relative inline-block whitespace-nowrap pb-[0.22em] leading-none ${
        className ?? ""
      }`}
    >
      <span className="font-signature text-[1.55em] font-bold tracking-[-0.01em] text-chalk transition-colors duration-300 ease-soft group-hover/logo:text-neon">
        {text}
      </span>

      {flourish ? (
        <svg
          aria-hidden
          viewBox="0 0 100 10"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-[0.3em] w-full overflow-visible"
        >
          {/* One unbroken pen stroke: dips left, rides flat, flicks up at the end. */}
          <path
            d="M1 5.5C14 9 34 8 52 5.6c14-1.9 27-3.6 39-.6-6 2.6-13 3.2-20 2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="text-neon"
          />
        </svg>
      ) : null}
    </span>
  );
}
