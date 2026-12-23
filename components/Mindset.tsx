import { MANIFESTO, PASSIONS } from "@/lib/content";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Mindset() {
  return (
    <section id="pristup" className="py-24 sm:py-32">
      <div className="shell">
        <SectionHeader title="Jak pracuju" lead={MANIFESTO} />

        <div className="mt-16 grid gap-6 lg:grid-cols-2 lg:gap-16">
          <h3 className="display text-[clamp(2.2rem,4.6vw,3.6rem)]">Weby děláme ve dvou</h3>
          <div className="space-y-5">
            <p className="max-w-measure text-pretty text-lg leading-[1.7]">
              Webové projekty dotahuju s bratrem. Máme rozdělené role a společný
              standard: projekt není hotový, když je hotový z devadesáti procent.
            </p>
            <p className="lead">
              Poslední desetina jsou okrajové případy, výkon, přístupnost a nasazení.
              Právě ta odděluje demo od produktu.
            </p>
          </div>
        </div>

        <h3 className="display mt-20 text-[clamp(2.2rem,4.6vw,3.6rem)]">Mimo práci</h3>
        <dl className="mt-8 grid gap-x-16 sm:grid-cols-2">
          {PASSIONS.map((p) => (
            <div key={p.title} className="rule border-t py-6">
              <dt className="display text-[1.7rem] leading-[1.15]">{p.title}</dt>
              <dd className="mt-2">
                <p className="font-semibold">{p.meta}</p>
                <p className="soft mt-1 max-w-measure leading-relaxed">{p.body}</p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
