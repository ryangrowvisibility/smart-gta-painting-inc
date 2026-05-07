const items = [
  { value: "4.7★", label: "Google Rating" },
  { value: "43", label: "Reviews" },
  { value: "7", label: "Days a Week" },
  { value: "7am", label: "Start Time" },
  { value: "GTA", label: "Service Area" },
];

export default function TrustStrip() {
  return (
    <section className="bg-[oklch(0.17_0.015_240)] border-y border-white/5 py-8" aria-label="Key facts">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap justify-center md:justify-between gap-8">
          {items.map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-1 text-center">
              <span className="font-[family-name:var(--font-oswald)] font-700 text-2xl text-[oklch(0.65_0.14_235)] uppercase tracking-wider" style={{ fontWeight: 700 }}>
                {item.value}
              </span>
              <span className="text-xs uppercase tracking-widest text-[oklch(0.50_0.005_240)] font-[family-name:var(--font-hanken)]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
