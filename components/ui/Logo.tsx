import LogoMark from "@/components/ui/LogoMark";

type Props = {
  /** Sizing lives with the caller: set a text-* class here. */
  className?: string;
};

/**
 * The header logo: the M² circuit-trace mark, sized from the caller's
 * font-size. On hover the trace lights up in neon.
 */
export default function Logo({ className }: Props) {
  return (
    <span role="img" aria-label="M²" className={`group/logo inline-flex leading-none ${className ?? ""}`}>
      <LogoMark
        ink="currentColor"
        className="h-[1.8em] w-auto text-chalk transition-colors duration-300 ease-soft group-hover/logo:text-neon"
      />
    </span>
  );
}
