// Centered Typographic Monolith — distill flavor: single oversized phrase, massive whitespace, one CTA
export default function Hero() {
  return (
    <section
      className="relative min-h-[100dvh] flex flex-col items-center justify-center bg-[oklch(0.12_0.015_240)] text-center pt-20 pb-24 px-6 overflow-hidden"
      aria-label="Hero"
    >
      {/* Subtle background mesh */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, oklch(0.55 0.14 235) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-5xl mx-auto w-full">
        {/* Eyebrow */}
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[oklch(0.55_0.14_235)] mb-10 animate-fade-in">
          Brampton &nbsp;·&nbsp; GTA &nbsp;·&nbsp; Since 2019
        </p>

        {/* The monolith headline */}
        <h1
          className="font-[family-name:var(--font-oswald)] font-700 text-6xl sm:text-7xl md:text-[6rem] lg:text-[7.5rem] uppercase leading-[0.92] tracking-tight text-white mb-10 animate-fade-up"
          style={{ fontWeight: 700 }}
        >
          Smart
          <br />
          <span className="text-[oklch(0.65_0.14_235)]">GTA</span>
          <br />
          Painting
        </h1>

        {/* Distilled sub-line */}
        <p className="font-[family-name:var(--font-hanken)] text-lg text-[oklch(0.60_0.008_240)] leading-relaxed max-w-md mx-auto mb-12 animate-fade-up delay-100">
          Professional painting for condos, homes, and commercial spaces. Led by Sharan. On time. Done right.
        </p>

        {/* Single CTA */}
        <div className="animate-fade-up delay-200">
          <a
            href="tel:+16477711308"
            className="inline-flex items-center gap-3 px-10 py-4 bg-[oklch(0.55_0.14_235)] text-white font-[family-name:var(--font-hanken)] font-semibold text-sm uppercase tracking-widest transition-all duration-150 hover:bg-[oklch(0.65_0.14_235)] active:scale-[0.97]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.22 1.18 2 2 0 012.18 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.18 6.18l1.28-1.28a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
            </svg>
            647-771-1308
          </a>
        </div>

        {/* Supporting meta */}
        <p className="mt-8 text-xs text-[oklch(0.40_0.005_240)] animate-fade-in delay-300 tracking-widest uppercase">
          Available 7am – 10pm · 7 days a week · 4.7 stars · 43 reviews
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-30" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="oklch(0.94 0.006 240)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6,9 12,15 18,9"/>
        </svg>
      </div>
    </section>
  );
}
