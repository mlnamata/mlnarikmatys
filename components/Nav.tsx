"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROFILE, PROFILE_PATH, SECTIONS } from "@/lib/content";
import Logo from "@/components/ui/Logo";
import CzechFlag from "@/components/ui/CzechFlag";

export default function Nav() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  /* The section crossing the middle of the screen is the current one. */
  useEffect(() => {
    setActive("");
    if (!home) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
          else setActive((id) => (id === e.target.id ? "" : id));
        }),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [home]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  /* On the home page plain anchors, so smooth scrolling picks them up. */
  const links = [
    ...SECTIONS.map((s) => ({
      label: s.label,
      href: home ? `#${s.id}` : `/#${s.id}`,
      current: active === s.id ? ("true" as const) : undefined,
    })),
    {
      label: "Profil",
      href: PROFILE_PATH,
      current: pathname === PROFILE_PATH ? ("page" as const) : undefined,
    },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-night text-chalk">
      <div className="shell flex h-16 items-center justify-between gap-6 sm:h-20">
        <Link
          href={home ? "#uvod" : "/"}
          aria-label={home ? "Matyáš Mlnařík, zpět nahoru" : "Matyáš Mlnařík, úvodní stránka"}
          className="flex shrink-0 items-center gap-2.5"
        >
          <Logo className="h-10 sm:h-12" />
          <CzechFlag className="h-3 w-[18px] rounded-[2px]" />
        </Link>

        <nav aria-label="Hlavní navigace" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} aria-current={l.current} className="nav-link">
              {l.label}
            </a>
          ))}
          <a href={`mailto:${PROFILE.email}`} className="btn-outline">
            Napsat e-mail
          </a>
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
          className="-mr-3 min-h-11 px-3 font-semibold md:hidden"
        >
          {open ? "Zavřít" : "Menu"}
        </button>
      </div>

      <nav
        id="menu"
        aria-label="Hlavní navigace"
        hidden={!open}
        className="shell border-t border-line pb-8 pt-3 md:hidden"
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            aria-current={l.current}
            onClick={() => setOpen(false)}
            className="display block py-2.5 text-4xl aria-[current]:text-neon"
          >
            {l.label}
          </a>
        ))}
        <a href={`mailto:${PROFILE.email}`} className="btn-neon mt-5 w-full">
          Napsat e-mail
        </a>
      </nav>
    </header>
  );
}
