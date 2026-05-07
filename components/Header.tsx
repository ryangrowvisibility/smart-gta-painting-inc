"use client";

import { useState, useEffect } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#services", label: "Services" },
    { href: "#process", label: "Process" },
    { href: "#reviews", label: "Reviews" },
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[oklch(0.10_0.015_240)]/95 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Wordmark */}
        <a
          href="#"
          className="font-[family-name:var(--font-oswald)] font-700 text-xl text-white uppercase tracking-widest"
          style={{ fontWeight: 700 }}
          aria-label="Smart GTA Painting home"
        >
          Smart<span className="text-[oklch(0.65_0.14_235)]">GTA</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-widest text-[oklch(0.65_0.008_240)] hover:text-white transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="tel:+16477711308"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 border border-[oklch(0.55_0.14_235)] text-[oklch(0.65_0.14_235)] text-xs font-semibold uppercase tracking-widest font-[family-name:var(--font-hanken)] transition-all duration-150 hover:bg-[oklch(0.55_0.14_235)] hover:text-white active:scale-[0.97]"
        >
          647-771-1308
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-[oklch(0.65_0.008_240)] hover:text-white transition-colors"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {menuOpen ? (
              <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
            ) : (
              <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[oklch(0.14_0.015_240)] border-b border-white/5 px-6 pb-6">
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-xs font-semibold uppercase tracking-widest text-[oklch(0.65_0.008_240)] hover:text-white py-1"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+16477711308"
              className="px-5 py-3 border border-[oklch(0.55_0.14_235)] text-[oklch(0.65_0.14_235)] text-xs font-semibold uppercase tracking-widest text-center mt-2"
            >
              647-771-1308
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
