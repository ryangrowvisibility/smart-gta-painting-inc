export default function Contact() {
  return (
    <section
      id="contact"
      className="py-28 bg-[oklch(0.12_0.015_240)]"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: phone-card hero */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[oklch(0.55_0.14_235)] mb-4">
              Get In Touch
            </p>
            <h2
              id="contact-heading"
              className="font-[family-name:var(--font-oswald)] font-700 text-5xl uppercase text-white leading-tight tracking-tight mb-10"
              style={{ fontWeight: 700 }}
            >
              Book Your<br />
              <span className="text-[oklch(0.65_0.14_235)]">Free Quote</span>
            </h2>

            {/* Phone hero */}
            <a
              href="tel:+16477711308"
              className="block group mb-8"
              aria-label="Call Smart GTA Painting at 647-771-1308"
            >
              <div className="font-[family-name:var(--font-oswald)] font-700 text-4xl md:text-5xl uppercase text-white group-hover:text-[oklch(0.65_0.14_235)] transition-colors duration-200 tracking-wide" style={{ fontWeight: 700 }}>
                647-771-1308
              </div>
              <div className="font-[family-name:var(--font-hanken)] text-[oklch(0.45_0.005_240)] text-xs uppercase tracking-widest mt-2">
                7am – 10pm · 7 days a week
              </div>
            </a>

            <div className="space-y-4">
              {[
                {
                  icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                    </svg>
                  ),
                  text: "1098 Peter Robertson Blvd unit#7, Brampton, ON L6R 3A5",
                },
                {
                  icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>
                    </svg>
                  ),
                  text: "Monday – Sunday, 7:00am – 10:00pm",
                },
                {
                  icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                    </svg>
                  ),
                  text: "Facebook: Smart GTA Painting Inc",
                  href: "https://www.facebook.com/p/Smart-GTA-Painting-Inc-100051475016024/",
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="shrink-0 text-[oklch(0.55_0.14_235)] mt-0.5">{item.icon}</div>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-[family-name:var(--font-hanken)] text-[oklch(0.55_0.005_240)] text-sm hover:text-[oklch(0.65_0.14_235)] transition-colors"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span className="font-[family-name:var(--font-hanken)] text-[oklch(0.55_0.005_240)] text-sm">{item.text}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="bg-[oklch(0.17_0.015_240)] border border-white/5 p-8">
            <h3 className="font-[family-name:var(--font-oswald)] font-700 text-xl uppercase tracking-wider text-white mb-6" style={{ fontWeight: 700 }}>
              Send a Message
            </h3>
            <form
              action="mailto:smartgtapainting@gmail.com"
              method="get"
              encType="text/plain"
              className="space-y-4"
              aria-label="Contact form"
            >
              <div>
                <label htmlFor="c-name" className="block text-xs font-semibold uppercase tracking-widest text-[oklch(0.45_0.005_240)] mb-1.5">
                  Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="c-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Jane Smith"
                  className="w-full bg-[oklch(0.12_0.015_240)] border border-white/10 px-4 py-3 text-white placeholder-[oklch(0.35_0.005_240)] text-sm focus:outline-none focus:border-[oklch(0.55_0.14_235)] transition-colors"
                />
              </div>
              <div>
                <label htmlFor="c-phone" className="block text-xs font-semibold uppercase tracking-widest text-[oklch(0.45_0.005_240)] mb-1.5">
                  Phone <span aria-hidden="true">*</span>
                </label>
                <input
                  id="c-phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="647-555-0000"
                  className="w-full bg-[oklch(0.12_0.015_240)] border border-white/10 px-4 py-3 text-white placeholder-[oklch(0.35_0.005_240)] text-sm focus:outline-none focus:border-[oklch(0.55_0.14_235)] transition-colors"
                />
              </div>
              <div>
                <label htmlFor="c-service" className="block text-xs font-semibold uppercase tracking-widest text-[oklch(0.45_0.005_240)] mb-1.5">
                  Project Type
                </label>
                <select
                  id="c-service"
                  name="service"
                  className="w-full bg-[oklch(0.12_0.015_240)] border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-[oklch(0.55_0.14_235)] transition-colors"
                >
                  <option value="">Select...</option>
                  <option value="interior">Interior Painting</option>
                  <option value="exterior">Exterior Painting</option>
                  <option value="condo">Condo Painting</option>
                  <option value="commercial">Commercial</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="c-msg" className="block text-xs font-semibold uppercase tracking-widest text-[oklch(0.45_0.005_240)] mb-1.5">
                  Details
                </label>
                <textarea
                  id="c-msg"
                  name="body"
                  rows={3}
                  placeholder="Tell us about your project..."
                  className="w-full bg-[oklch(0.12_0.015_240)] border border-white/10 px-4 py-3 text-white placeholder-[oklch(0.35_0.005_240)] text-sm focus:outline-none focus:border-[oklch(0.55_0.14_235)] transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-[oklch(0.55_0.14_235)] text-white font-[family-name:var(--font-hanken)] font-semibold text-xs uppercase tracking-widest transition-all duration-150 hover:bg-[oklch(0.65_0.14_235)] active:scale-[0.97]"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
