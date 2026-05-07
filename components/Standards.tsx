export default function Standards() {
  return (
    <section
      className="py-28 bg-[oklch(0.17_0.015_240)]"
      aria-labelledby="standards-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Full-bleed dark philosophy statement */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[oklch(0.55_0.14_235)] mb-4">
              Our Standard
            </p>
            <h2
              id="standards-heading"
              className="font-[family-name:var(--font-oswald)] font-700 text-5xl md:text-6xl uppercase text-white leading-tight tracking-tight mb-10"
              style={{ fontWeight: 700 }}
            >
              Economical.<br />
              On Time.<br />
              Best Quality.
            </h2>

            <div className="space-y-5 font-[family-name:var(--font-hanken)] text-[oklch(0.58_0.005_240)] leading-relaxed">
              <p>
                Sharan founded Smart GTA Painting with a simple promise: competitive pricing without cutting corners on materials or craft. In a GTA market where painters can charge a premium for the same level of work, Smart GTA delivers genuine value — what multiple reviewers describe as &ldquo;economical quote, best quality work.&rdquo;
              </p>
              <p>
                The team operates 7am to 10pm, seven days a week. That availability isn&apos;t incidental — it&apos;s part of how the business works. Condos have elevator booking windows. Commercial spaces need evening and weekend work. Homeowners have schedules. Smart GTA works around yours.
              </p>
              <p>
                Every project runs through the same process: consult, plan, prep, paint, check. No improvisation on scope mid-job. No rushed finish at the end. The final walkthrough happens every time — because a job isn&apos;t done until the client has seen it and confirmed it&apos;s right.
              </p>
              <p>
                43 Google reviews at 4.7 stars, across clients in Brampton, Mississauga, and Toronto. The consistency in the reviews says the same things: punctual, professional, quality materials. We take that seriously.
              </p>
            </div>
          </div>

          {/* Right: pillar stats */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: "4.7★", label: "Google Rating" },
              { value: "43", label: "Google Reviews" },
              { value: "7am–10pm", label: "Daily Hours" },
              { value: "7", label: "Days a Week" },
              { value: "GTA-wide", label: "Service Area" },
              { value: "Sharan", label: "Owner & Lead" },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-[oklch(0.12_0.015_240)] border border-white/5 p-5"
              >
                <div className="font-[family-name:var(--font-oswald)] font-700 text-2xl text-[oklch(0.65_0.14_235)] mb-1" style={{ fontWeight: 700 }}>
                  {item.value}
                </div>
                <div className="font-[family-name:var(--font-hanken)] text-xs uppercase tracking-widest text-[oklch(0.45_0.005_240)]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
