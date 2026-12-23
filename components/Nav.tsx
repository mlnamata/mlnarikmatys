"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROFILE_PATH, SECTIONS } from "@/lib/content";
import LogoMark from "@/components/ui/LogoMark";

/** Sits flat across the top; once the page scrolls it shrinks into a floating pill. */
export default function Nav() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [floating, setFloating] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setFloating(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  /* On the home page plain anchors, so smooth scrolling picks them up. */
  const links = [
    ...SECTIONS.map((s) => ({ label: s.label, href: home ? `#${s.id}` : `/#${s.id}` })),
    { label: "Profil", href: PROFILE_PATH },
  ];

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 text-night sm:px-6">
      <div
        className={`pointer-events-auto mx-auto rounded-[1.75rem] transition-[max-width,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          floating || open
            ? "bg-white/90 shadow-float backdrop-blur-lg md:max-w-[47rem]"
            : "max-w-[82rem]"
        }`}
      >
        <div className={`flex h-14 items-center justify-between gap-4 pl-2 pr-1.5 transition-[padding] duration-500 sm:pl-4 ${floating || open ? "" : "md:pr-4"}`}>
          <Link
            href={home ? "#uvod" : "/"}
            aria-label={home ? "Matyáš Mlnařík, zpět nahoru" : "Matyáš Mlnařík, úvodní stránka"}
            className="flex shrink-0 items-center gap-2.5 font-semibold tracking-[-0.02em]"
          >
            <LogoMark tone="light" className="h-8 w-8" />
            Matyáš Mlnařík
          </Link>

          <nav aria-label="Hlavní navigace" className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                aria-current={pathname === l.href ? "page" : undefined}
                className="rounded-full px-3 py-2 text-[15px] transition-colors hover:bg-night/[0.07] aria-[current]:font-semibold"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#kontakt"
              className="ml-2 rounded-full bg-night px-5 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-neon-deep"
            >
              Kontakt
            </a>
          </nav>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Zavřít menu" : "Otevřít menu"}
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center md:hidden"
          >
            <svg viewBox="0 0 20 20" aria-hidden className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
              <path d={open ? "M4 4L16 16M16 4L4 16" : "M2 7H18M2 13H18"} />
            </svg>
          </button>
        </div>

        <nav id="menu" aria-label="Hlavní navigace" hidden={!open} className="px-4 pb-4 pt-2 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="title block py-2 text-[2rem] leading-tight"
            >
              {l.label}
            </a>
          ))}
          <a href="#kontakt" onClick={() => setOpen(false)} className="btn-neon mt-5 w-full">
            Kontakt
          </a>
        </nav>
      </div>
    </header>
  );
}
