const cities = [
  "Brampton",
  "Mississauga",
  "Toronto",
  "Etobicoke",
  "Oakville",
  "Vaughan",
  "Caledon",
  "Bolton",
];

export default function ServiceArea() {
  return (
    <section className="py-20 bg-[oklch(0.17_0.015_240)]" aria-labelledby="area-heading">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Cities */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[oklch(0.55_0.14_235)] mb-4">
              Service Area
            </p>
            <h2
              id="area-heading"
              className="font-[family-name:var(--font-oswald)] font-700 text-4xl uppercase text-white leading-tight tracking-tight mb-8"
              style={{ fontWeight: 700 }}
            >
              Brampton & GTA
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {cities.map((city) => (
                <div key={city} className="flex items-center gap-3">
                  <span className="w-px h-4 bg-[oklch(0.55_0.14_235)]" aria-hidden="true" />
                  <span className="font-[family-name:var(--font-hanken)] text-[oklch(0.65_0.005_240)] text-sm">{city}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 font-[family-name:var(--font-hanken)] text-[oklch(0.40_0.005_240)] text-xs">
              Not on the list? Call 647-771-1308 — we likely still cover you.
            </p>
          </div>

          {/* Map */}
          <div className="h-72 border border-white/10 overflow-hidden">
            <iframe
              title="Smart GTA Painting location in Brampton, ON"
              src="https://maps.google.com/maps?q=1098+Peter+Robertson+Blvd+Brampton+ON&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              aria-label="Map showing Smart GTA Painting location in Brampton, Ontario"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
