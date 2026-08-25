"use client";

import { motion } from "framer-motion";
import { HARDWARE } from "@/lib/content";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Hardware() {
  return (
    <section id="hardware" className="relative py-20 sm:py-28">
      <div className="shell">
        <SectionHeader
          num="03"
          eyebrow="Hardware a výroba"
          title="Stroje"
          lead="Fyzická část práce: stavba strojů, výroba z oceli a dřeva a datová analýza historických objektů."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {HARDWARE.map((block, i) => (
            <motion.article
              key={block.num}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="card card-flip group flex flex-col p-7 sm:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="display stroke-text text-5xl transition-all duration-500 group-hover:[-webkit-text-stroke-color:#08090C]">
                  {block.num}
                </span>
                <span className="rounded-full border border-line px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-wide2 text-smoke transition-colors duration-500 group-hover:border-night/25 group-hover:text-night/70">
                  {block.tag}
                </span>
              </div>

              <h3 className="display mt-8 text-balance text-[clamp(1.6rem,3vw,2rem)] text-chalk transition-colors duration-500 group-hover:text-night lg:min-h-[3.6rem]">
                {block.title}
              </h3>

              <p className="mt-4 text-[15px] leading-[1.7] text-smoke transition-colors duration-500 group-hover:text-night/80">
                {block.body}
              </p>

              <ul className="mt-7 space-y-2.5 border-t border-line pt-6 transition-colors duration-500 group-hover:border-night/20">
                {block.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15px] text-chalk transition-colors duration-500 group-hover:text-night"
                  >
                    <span
                      aria-hidden
                      className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rounded-full bg-neon transition-colors duration-500 group-hover:bg-night"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
