"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;

/** One shared entrance: everything lifts in on the same curve, staggered. */
function fadeUp(delay: number) {
  return {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  };
}

/* Anton is condensed, so the name is sized from its rendered width rather than
   guessed vw units: it fills the shell (viewport minus its padding) and is
   capped by viewport height so the poster never eats the whole screen.
   Rendered width per 1em: "Matyáš" 2.98, "Mlnařík" 3.29, one line 6.43.
   The divisors below carry ~2% slack so the line never wraps. */
/* 194px = the 1400px shell's inner width divided by the same ratio, so the
   name stops growing once the shell hits its max width. */
const FULL_LINE =
  "lg:text-[min((100vw-96px)/6.72,194px,27svh)] lg:inline-block";
const LINE_1 =
  `text-[min((100vw-40px)/3.04,24svh)] sm:text-[min((100vw-64px)/3.04,24svh)] ${FULL_LINE}`;
const LINE_2 =
  `text-[min((100vw-40px)/3.36,24svh)] sm:text-[min((100vw-64px)/3.36,24svh)] lg:ml-[0.1em] ${FULL_LINE}`;

export default function Hero() {
  return (
    <section
      id="uvod"
      className="relative flex min-h-[92svh] flex-col justify-center overflow-hidden pb-16 pt-32 sm:pt-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_55%_at_12%_-5%,rgba(0,163,255,0.22),transparent_65%),radial-gradient(45%_45%_at_90%_10%,rgba(0,87,255,0.16),transparent_70%)]"
      />

      <div className="shell relative">
        {/* Two stacked lines on phones, one full-bleed line from lg up. */}
        <h1 className="display leading-[1.14] lg:whitespace-nowrap">
          <motion.span {...fadeUp(0.12)} className={`block text-chalk ${LINE_1}`}>
            {PROFILE.displayName[0]}
          </motion.span>{" "}
          <motion.span {...fadeUp(0.2)} className={`block text-neon ${LINE_2}`}>
            {PROFILE.displayName[1]}
          </motion.span>
        </h1>

        <div className="mt-10 grid gap-8 border-t border-line pt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
          <motion.div {...fadeUp(0.3)}>
            <p className="display text-[clamp(1.15rem,2.4vw,1.75rem)] text-chalk">
              {PROFILE.role}
            </p>
          </motion.div>

          <motion.div {...fadeUp(0.4)} className="flex flex-wrap items-center gap-3">
            <a href="#hope-to-see" className="btn-neon">
              Hlavní projekt
              <span aria-hidden>→</span>
            </a>
            <a href={`mailto:${PROFILE.email}`} className="btn-outline">
              Napsat e-mail
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
