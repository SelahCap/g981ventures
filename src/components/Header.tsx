"use client";

import { useEffect, useState } from "react";
import { nav } from "@/content/site";
import { Wordmark } from "./Wordmark";

/**
 * Understated header: transparent over the hero, then a quiet ivory bar once
 * the visitor scrolls. Tracks the active section; mobile uses a full-screen menu.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,border-color] duration-700 ease-[var(--ease-quiet)] ${
        solid
          ? "border-b border-stone-soft/70 bg-ivory/95 text-forest backdrop-blur-sm"
          : "border-b border-transparent bg-transparent text-ivory"
      }`}
    >
      <a
        href="#main"
        className="label sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-ivory focus:px-4 focus:py-2 focus:text-forest"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-6 sm:px-10 lg:h-20 lg:px-16">
        <a href="#top" className="relative z-10" onClick={() => setOpen(false)}>
          <Wordmark variant="inline" />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-10">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={`label link-quiet transition-opacity duration-500 ${
                    active === item.id ? "opacity-100 [background-size:100%_1px]" : "opacity-75 hover:opacity-100"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="label relative z-10 -mr-2 flex h-11 items-center gap-3 px-2 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <span aria-hidden className="relative block h-2.5 w-5">
            <span
              className={`absolute left-0 h-px w-5 bg-current transition-transform duration-500 ${
                open ? "top-1/2 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 h-px w-5 bg-current transition-transform duration-500 ${
                open ? "top-1/2 -rotate-45" : "bottom-0"
              }`}
            />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 z-0 bg-midnight text-ivory lg:hidden"
      >
        <nav aria-label="Mobile" className="flex h-full flex-col justify-center px-8">
          <ul className="space-y-7">
            {nav.map((item, i) => (
              <li key={item.id} className="hero-enter" style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-5 font-serif text-4xl"
                >
                  <span className="label w-6 text-champagne">0{i + 1}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="label mt-16 text-ivory-muted">Built for generations.</p>
        </nav>
      </div>
    </header>
  );
}
