const steps = [
  {
    n: "01",
    title: "Contact",
    description: "Call or message. Tell us the space, the surface, and your timeline. We respond the same day.",
  },
  {
    n: "02",
    title: "Consult & Quote",
    description: "We assess the job and give you a clear, competitive quote. No vague estimates.",
  },
  {
    n: "03",
    title: "Colour & Planning",
    description: "Colour selection, finish choice, and timing confirmed. Everything decided before we show up.",
  },
  {
    n: "04",
    title: "Surface Prep",
    description: "Furniture protected. Surfaces patched, sanded, primed. The foundation for paint that lasts.",
  },
  {
    n: "05",
    title: "Painting",
    description: "Sharan and the team execute on every detail. Punctual, professional, quality materials throughout.",
  },
  {
    n: "06",
    title: "Final Check",
    description: "Walk-through at the end. Every surface reviewed. Anything that needs touching up gets touched up — that day.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="py-28 bg-[oklch(0.17_0.015_240)]"
      aria-labelledby="process-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[oklch(0.55_0.14_235)] mb-4">
            How It Works
          </p>
          <h2
            id="process-heading"
            className="font-[family-name:var(--font-oswald)] font-700 text-5xl md:text-6xl uppercase text-white leading-tight tracking-tight"
            style={{ fontWeight: 700 }}
          >
            Six Steps
          </h2>
        </div>

        {/* Step grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {steps.map((step) => (
            <div key={step.n} className="bg-[oklch(0.17_0.015_240)] p-8">
              <div className="font-[family-name:var(--font-oswald)] text-[oklch(0.55_0.14_235)] text-xs uppercase tracking-[0.3em] mb-3" aria-hidden="true">
                {step.n}
              </div>
              <h3 className="font-[family-name:var(--font-oswald)] font-700 text-2xl uppercase text-white mb-4" style={{ fontWeight: 700 }}>
                {step.title}
              </h3>
              <p className="font-[family-name:var(--font-hanken)] text-[oklch(0.55_0.005_240)] text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 flex flex-col sm:flex-row items-center gap-6 justify-between">
          <p className="font-[family-name:var(--font-hanken)] text-[oklch(0.55_0.005_240)] text-sm">
            Available 7am–10pm, 7 days a week.
          </p>
          <a
            href="tel:+16477711308"
            className="inline-flex items-center gap-3 px-8 py-3.5 border border-[oklch(0.55_0.14_235)] text-[oklch(0.65_0.14_235)] font-[family-name:var(--font-hanken)] font-semibold text-sm uppercase tracking-widest transition-all duration-150 hover:bg-[oklch(0.55_0.14_235)] hover:text-white active:scale-[0.97]"
          >
            647-771-1308
          </a>
        </div>
      </div>
    </section>
  );
}
