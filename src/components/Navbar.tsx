"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#stats", label: "Stats" },
  { href: "#clients", label: "Clients" },
  { href: "#accredianEdge", label: "Accredian Edge" },
  { href: "#cat", label: "CAT" },
  { href: "#howItWorks", label: "How It Works" },
  { href: "#faqs", label: "FAQs" },
  { href: "#testimonials", label: "Testimonials" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-all duration-200 ${
        scrolled
          ? "border-line/80 bg-[linear-gradient(90deg,rgba(255,255,255,0.98),rgba(241,247,255,0.95)_45%,rgba(234,244,255,0.92))] shadow-[0_1px_0_0_rgba(16,20,46,0.06),0_12px_36px_-26px_rgba(16,20,46,0.3)]"
          : "border-transparent bg-[linear-gradient(90deg,rgba(255,255,255,0.9),rgba(241,247,255,0.86)_45%,rgba(234,244,255,0.82))]"
      }`}
    >
      <nav className="mx-auto grid max-w-6xl grid-cols-[auto_1fr] items-center gap-4 px-4 py-3 sm:px-6 sm:py-4 sm:gap-6">
        <a href="#home" className="group inline-flex items-center gap-3 rounded-full border border-white/80 bg-[linear-gradient(135deg,rgba(255,255,255,0.95),rgba(241,245,255,0.95))] px-4 py-2 font-display text-base font-semibold tracking-tight text-ink shadow-[0_16px_34px_-26px_rgba(16,20,46,0.38)] transition-transform hover:-translate-y-0.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[linear-gradient(135deg,#3654ff,#7c8cff)] text-sm text-white shadow-[0_12px_20px_-16px_rgba(54,84,255,0.85)]">
            A
          </span>
          <span>
            Accredian <span className="text-accent-blue">Enterprise</span>
          </span>
        </a>

        <ul className="hidden items-center justify-end gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3 py-2 text-sm text-slate transition-all hover:bg-[linear-gradient(135deg,rgba(54,84,255,0.12),rgba(54,84,255,0.04))] hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="relative flex h-11 w-11 flex-none flex-col items-center justify-center gap-1.5 justify-self-end rounded-full border border-line bg-[linear-gradient(135deg,rgba(255,255,255,0.96),rgba(241,245,255,0.92))] shadow-[0_12px_24px_-20px_rgba(16,20,46,0.3)] transition-transform hover:-translate-y-0.5 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <span
            className={`block h-0.5 w-5 rounded-full bg-ink transition-transform duration-300 ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 rounded-full bg-ink transition-opacity duration-200 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 rounded-full bg-ink transition-transform duration-300 ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      <div
        className={`fixed inset-0 z-40 md:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <button
          type="button"
          aria-label="Close menu"
          className={`absolute inset-0 bg-ink/25 transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <div
          id="mobile-nav"
          className={`absolute left-3 right-3 top-3 rounded-[1.75rem] border border-line bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(247,247,244,0.98))] shadow-[0_30px_90px_-50px_rgba(16,20,46,0.45)] transition-all duration-300 ${
            open ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
          }`}
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-accent-blue">
              Navigation
            </p>
            <button
              type="button"
              className="rounded-full border border-line bg-[linear-gradient(135deg,rgba(54,84,255,0.12),rgba(54,84,255,0.04))] px-3 py-2 text-xs text-slate"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
          </div>
          <div className="space-y-4 px-5 py-5">
            <ul className="grid gap-2 text-sm">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="flex items-center justify-between rounded-2xl border border-line bg-white px-4 py-3 text-ink transition-all hover:-translate-y-0.5 hover:border-accent-blue hover:bg-[linear-gradient(135deg,rgba(54,84,255,0.1),rgba(54,84,255,0.03))]"
                    onClick={() => setOpen(false)}
                  >
                    <span>{link.label}</span>
                    <span className="text-slate-light">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}