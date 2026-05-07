export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[oklch(0.08_0.010_240)] border-t border-white/5 py-12" role="contentinfo">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="font-[family-name:var(--font-oswald)] font-700 text-white text-xl uppercase tracking-widest mb-2" style={{ fontWeight: 700 }}>
              Smart<span className="text-[oklch(0.65_0.14_235)]">GTA</span> Painting
            </div>
            <p className="font-[family-name:var(--font-hanken)] text-[oklch(0.40_0.005_240)] text-xs max-w-xs">
              Professional painting for Brampton, GTA, Mississauga, and Toronto.
            </p>
          </div>
          <nav className="flex flex-wrap gap-6" aria-label="Footer navigation">
            {[
              { href: "#services", label: "Services" },
              { href: "#process", label: "Process" },
              { href: "#reviews", label: "Reviews" },
              { href: "#faq", label: "FAQ" },
              { href: "#contact", label: "Contact" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs uppercase tracking-widest font-[family-name:var(--font-hanken)] text-[oklch(0.40_0.005_240)] hover:text-[oklch(0.65_0.14_235)] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="tel:+16477711308"
            className="font-[family-name:var(--font-oswald)] font-700 text-[oklch(0.55_0.14_235)] text-xl uppercase hover:text-[oklch(0.65_0.14_235)] transition-colors"
            style={{ fontWeight: 700 }}
          >
            647-771-1308
          </a>
        </div>
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between gap-3">
          <p className="font-[family-name:var(--font-hanken)] text-[oklch(0.30_0.005_240)] text-xs uppercase tracking-widest">
            &copy; {year} Smart GTA Painting Inc. Brampton, ON.
          </p>
          <a
            href="https://www.facebook.com/p/Smart-GTA-Painting-Inc-100051475016024/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-[family-name:var(--font-hanken)] text-xs uppercase tracking-widest text-[oklch(0.30_0.005_240)] hover:text-[oklch(0.55_0.14_235)] transition-colors"
          >
            Facebook
          </a>
        </div>
      </div>
    </footer>
  );
}
