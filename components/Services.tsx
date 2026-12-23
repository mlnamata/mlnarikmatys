import { PROCESS, SERVICES } from "@/lib/content";
import Heading from "@/components/ui/Heading";
import ServiceArt from "@/components/ui/ServiceArt";

export default function Services() {
  return (
    <div className="on-dark rounded-[2rem] bg-night text-chalk md:rounded-[3.5rem]">
      <section id="sluzby" className="shell pt-24 lg:pt-36">
        <div className="grid items-end gap-x-12 gap-y-6 lg:grid-cols-2">
          <Heading count={SERVICES.length}>Co umím.</Heading>
          <p className="soft max-w-[34rem] text-pretty text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
            Software a hardware neberu jako dvě disciplíny. Kód ovládá pohyb a materiál
            drží toleranci, dohromady je to jeden systém.
          </p>
        </div>

        <ul className="mt-16 lg:mt-20">
          {SERVICES.map((s) => (
            <li
              key={s.title}
              className="rule grid items-center gap-x-10 gap-y-6 border-t py-9 lg:grid-cols-[13.75rem_minmax(0,1.15fr)_minmax(0,1fr)]"
            >
              <ServiceArt art={s.art} />
              <div>
                <p className="soft text-[15px]">{s.label}</p>
                <h3 className="title mt-2 max-w-[15em] text-balance text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.08]">
                  {s.title}
                </h3>
              </div>
              <p className="soft max-w-[34rem] text-pretty leading-relaxed">{s.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="jak" className="shell pb-24 pt-20 lg:pb-32 lg:pt-28">
        <Heading id="jak">Jak pracuju.</Heading>
        <ol className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {PROCESS.map((step, i) => (
            <li key={step.title} className="border-t-2 border-neon pt-5">
              <span aria-hidden className="title block text-[2.75rem] leading-none">
                {i + 1}
              </span>
              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em]">{step.title}</h3>
              <p className="soft mt-2 max-w-[24rem] text-pretty leading-relaxed">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
