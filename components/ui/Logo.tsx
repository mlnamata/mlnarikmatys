import LogoMark from "@/components/ui/LogoMark";

/** The header logo. The caller sets its height. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span role="img" aria-label="M²" className={`inline-flex ${className}`}>
      <LogoMark className="h-full w-auto" />
    </span>
  );
}
