"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { PROFILE, SECTIONS } from "@/lib/content";
import Logo from "@/components/ui/Logo";
import CzechFlag from "@/components/ui/CzechFlag";

export default function Nav() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  const [active, setActive] = useState<string>("uvod");

  useEffect(() => {
    const targets = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { threshold: [0.2, 0.5, 0.8], rootMargin: "-20% 0px -40% 0px" }
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/80 bg-night/80 backdrop-blur-xl">
      <div className="shell flex h-20 items-center justify-between gap-4">
        <a
          href="#uvod"
          aria-label="Matyáš Mlnařík — zpět nahoru"
          className="flex shrink-0 items-center gap-2.5"
        >
          <Logo className="text-xl sm:text-[22px]" />
          <CzechFlag className="hidden h-3 w-[18px] rounded-[2px] ring-1 ring-line sm:block" />
        </a>

        {/* Scrolls horizontally on narrow phones instead of wrapping the bar. */}
        <nav
          aria-label="Sekce"
          className="no-scrollbar flex min-w-0 items-center gap-1 overflow-x-auto text-nowrap"
        >
          {SECTIONS.map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-current={active === s.id ? "true" : undefined}
              className={`relative shrink-0 rounded-full px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wide2 transition-colors duration-300 sm:px-4 ${
                /* "Úvod" only on phones — elsewhere the wordmark links to the top. */
                i === 0 ? "sm:hidden" : ""
              } ${active === s.id ? "text-night" : "text-smoke hover:text-chalk"}`}
            >
              {active === s.id ? (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-neon"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
              {s.label}
            </a>
          ))}
        </nav>

        <a
          href={`mailto:${PROFILE.email}`}
          className="hidden shrink-0 rounded-full border border-line px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wide2 text-chalk transition-all duration-300 ease-soft hover:border-neon hover:bg-neon hover:text-night md:inline-block"
        >
          Kontakt
        </a>
      </div>

      <motion.div style={{ scaleX: progress }} className="h-0.5 origin-left bg-neon" />
    </header>
  );
}
