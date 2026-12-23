"use client";

import { useEffect, useRef, useState } from "react";
import { AWARDS } from "@/lib/content";
import Heading from "@/components/ui/Heading";
import { ChevronRight } from "@/components/ui/Icons";

const TILE = [
  "bg-neon text-night",
  "bg-night text-white",
  "bg-white text-night",
  "bg-neon-deep text-white",
] as const;

/** Awards as a row you move sideways: swipe, wheel or the two buttons. */
export default function Awards() {
  const row = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const update = () =>
      setEdge({
        start: el.scrollLeft < 8,
        end: el.scrollLeft > el.scrollWidth - el.clientWidth - 8,
      });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const move = (direction: 1 | -1) => {
    const el = row.current;
    const card = el?.firstElementChild;
    if (!el || !card) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: direction * (card.clientWidth + 24),
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <section id="oceneni" className="overflow-hidden py-24 lg:py-36">
      <div className="shell flex items-end justify-between gap-6">
        <Heading count={AWARDS.length}>Ocenění.</Heading>
        <div className="flex gap-2 pb-2">
          <button
            type="button"
            aria-label="Předchozí ocenění"
            onClick={() => move(-1)}
            disabled={edge.start}
            className="btn-round"
          >
            <ChevronRight className="h-5 w-5 rotate-180" />
          </button>
          <button
            type="button"
            aria-label="Další ocenění"
            onClick={() => move(1)}
            disabled={edge.end}
            className="btn-round"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <ul
        ref={row}
        tabIndex={0}
        aria-label="Seznam ocenění"
        className="award-row mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 lg:mt-16"
      >
        {AWARDS.map((a, i) => (
          <li key={a.name} className="w-[17.5rem] shrink-0 snap-start sm:w-[22rem]">
            <div
              className={`flex aspect-[5/6] flex-col justify-between rounded-[1.75rem] p-7 ${TILE[i % TILE.length]}`}
            >
              <h3 className="text-balance text-xl font-semibold leading-tight tracking-[-0.02em] sm:text-2xl">
                {a.name}
              </h3>
              <p className="title text-balance text-[2.2rem] leading-[1.02] sm:text-[2.9rem]">
                {a.kind}
              </p>
            </div>
            <p className="soft mt-5 text-pretty text-lg leading-relaxed">{a.note}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
