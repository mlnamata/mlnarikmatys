import LogoMark from "@/components/ui/LogoMark";

type Props = {
  /** Sizing lives with the caller: set a text-* class here. */
  className?: string;
};

/**
 * The header logo: the m² tile, sized from the caller's font-size.
 * On hover it lifts slightly and picks up the neon glow.
 */
export default function Logo({ className }: Props) {
  return (
    <span role="img" aria-label="M²" className={`group/logo inline-flex leading-none ${className ?? ""}`}>
      <LogoMark className="h-[1.9em] w-[1.9em] rounded-[30%] transition-all duration-300 ease-soft group-hover/logo:-translate-y-0.5 group-hover/logo:shadow-neon-sm" />
    </span>
  );
}
