import { AWARDS, PRESS } from "@/lib/content";

/** The proof in one sentence, right under the hero. */
export default function Stats() {
  return (
    <section aria-label="Ve zkratce" className="shell pb-24 lg:pb-36">
      <p className="title max-w-[62rem] text-[clamp(1.6rem,3.1vw,2.6rem)] leading-[1.15] tracking-[-0.035em]">
        <strong className="font-semibold">{AWARDS.length}&nbsp;soutěží a ocenění</strong>{" "}
        <span className="soft">za brýle Hope To See.</span>{" "}
        <strong className="font-semibold">Vítězství za střední Evropu</strong>{" "}
        <span className="soft">na festivalu Intelu.</span>{" "}
        <strong className="font-semibold">{PRESS.length}&nbsp;články</strong>{" "}
        <span className="soft">ve Forbesu, CzechCrunchi a Plzeňském deníku.</span>
      </p>
    </section>
  );
}
