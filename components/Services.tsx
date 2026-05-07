const services = [
  {
    num: "01",
    title: "Interior Painting",
    body: "Complete interior repaints for homes and condos. Every room done right — walls, ceilings, trim, and doors. Sharan and the team emphasise quality materials and careful prep throughout. Clients consistently note the seamless process from first consult to final walkthrough.",
  },
  {
    num: "02",
    title: "Exterior Painting",
    body: "Exterior painting built to last in GTA weather. We prep surfaces properly — cleaning, sanding, priming — before any colour goes on. The result holds up through Ontario winters instead of peeling by spring.",
  },
  {
    num: "03",
    title: "Condo Painting",
    body: "Condos require precision: tight spaces, strict building rules, minimal disruption to neighbours. Smart GTA Painting is experienced in condo work across the GTA. We protect what needs protecting and leave your unit looking exactly as you intended.",
  },
  {
    num: "04",
    title: "House Painting",
    body: "Full house interior and exterior repaints — single rooms to complete transformations. The same standard applies regardless of scope: quality materials, attention to detail, and a result you notice every time you walk in.",
  },
  {
    num: "05",
    title: "Commercial Painting",
    body: "Interior painting for small commercial spaces. We work professionally and on schedule — because your business can't wait. Clean prep, clean work, clean finish.",
  },
  {
    num: "06",
    title: "Wall Patching & Prep",
    body: "Proper prep is where paint jobs are won or lost. We patch holes and cracks, sand rough areas, prime where needed, and tape edges carefully. The surface is ready before the paint goes on.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-28 bg-[oklch(0.12_0.015_240)]"
      aria-labelledby="services-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[oklch(0.55_0.14_235)] mb-4">
            Services
          </p>
          <h2
            id="services-heading"
            className="font-[family-name:var(--font-oswald)] font-700 text-5xl md:text-6xl uppercase text-white leading-tight tracking-tight"
            style={{ fontWeight: 700 }}
          >
            What We Do
          </h2>
        </div>

        {/* Services list */}
        <div className="divide-y divide-white/5">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="py-8 grid md:grid-cols-4 gap-6 items-start group hover:bg-white/[0.02] transition-colors -mx-4 px-4"
            >
              {/* Number */}
              <div className="text-[oklch(0.30_0.008_240)] font-[family-name:var(--font-oswald)] text-sm uppercase tracking-widest" aria-hidden="true">
                {s.num}
              </div>

              {/* Title */}
              <div className="md:col-span-1">
                <h3 className="font-[family-name:var(--font-oswald)] font-600 text-xl uppercase tracking-wider text-white" style={{ fontWeight: 600 }}>
                  {s.title}
                </h3>
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <p className="font-[family-name:var(--font-hanken)] text-[oklch(0.60_0.005_240)] text-sm leading-relaxed">
                  {s.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
