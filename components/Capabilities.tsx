import { CAPABILITIES } from "@/lib/content";
import Reveal from "@/components/ui/Reveal";

/** Three blocks straight under the ticker — what the work actually covers. */
export default function Capabilities() {
  return (
    <section className="py-16 sm:py-20">
      <div className="shell grid gap-5 sm:grid-cols-3">
        {CAPABILITIES.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.07} className="card card-flip group p-7 sm:p-8">
            <div className="flex items-baseline justify-between gap-4">
              <span className="display text-2xl text-neon transition-colors duration-500 group-hover:text-night">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="display text-[clamp(1.6rem,3vw,2.2rem)] text-chalk transition-colors duration-500 group-hover:text-night">
                {c.title}
              </span>
            </div>
            <p className="mt-6 text-[15px] leading-relaxed text-smoke transition-colors duration-500 group-hover:text-night/80">
              {c.body}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
