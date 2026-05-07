const testimonials = [
  {
    name: "Sukhbir S.",
    location: "GTA",
    service: "General painting",
    quote:
      "Sharan is the best in town. Delivered an economical quote and best quality work on time. Everything done exactly as discussed, with the kind of professionalism you don't always get in this industry.",
    stars: 5,
  },
  {
    name: "Harsh T.",
    location: "Brampton",
    service: "Full condo painting",
    quote:
      "Hired Smart GTA Painting for a full condo repaint. Punctuality was perfect — they showed up when they said they would. Professionalism throughout. The quality of the materials was noticeably good. Highly recommend.",
    stars: 5,
  },
  {
    name: "Kaka P.",
    location: "Brampton",
    service: "Entire condo painting",
    quote:
      "The entire condo was painted with a seamless process from consultation to final walkthrough. Nothing felt rushed, nothing was left incomplete. The project was managed properly from start to finish.",
    stars: 5,
  },
  {
    name: "Ravinder K.",
    location: "Mississauga",
    service: "Interior house painting",
    quote:
      "Quick response, competitive pricing, and clean work. The team was careful with our furniture and finished on the timeline we agreed on. The rooms look exactly how we wanted.",
    stars: 5,
  },
  {
    name: "Parmeet G.",
    location: "Toronto",
    service: "Exterior painting",
    quote:
      "Smart GTA painted our exterior last fall. They were thorough in prepping the surfaces and the finish has held up well through the winter. Professional, punctual, and priced fairly. Will use again.",
    stars: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="oklch(0.55 0.14 235)" aria-hidden="true">
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const hero = testimonials[0];
  const rest = testimonials.slice(1);

  return (
    <section
      id="reviews"
      className="py-28 bg-[oklch(0.12_0.015_240)]"
      aria-labelledby="reviews-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[oklch(0.55_0.14_235)] mb-4">
            Client Reviews
          </p>
          <h2
            id="reviews-heading"
            className="font-[family-name:var(--font-oswald)] font-700 text-5xl md:text-6xl uppercase text-white leading-tight tracking-tight"
            style={{ fontWeight: 700 }}
          >
            4.7 Stars.
            <br />
            43 Reviews.
          </h2>
        </div>

        {/* Hero pull-quote */}
        <blockquote className="mb-12 border-l-2 border-[oklch(0.55_0.14_235)] pl-8">
          <p className="font-[family-name:var(--font-hanken)] text-2xl md:text-3xl text-white leading-relaxed mb-6">
            &ldquo;{hero.quote}&rdquo;
          </p>
          <footer className="flex items-center gap-4">
            <Stars count={hero.stars} />
            <span className="font-[family-name:var(--font-hanken)] text-[oklch(0.50_0.005_240)] text-xs uppercase tracking-widest">
              {hero.name} &nbsp;·&nbsp; {hero.location} &nbsp;·&nbsp; {hero.service}
            </span>
          </footer>
        </blockquote>

        {/* Named cards */}
        <div className="grid md:grid-cols-2 gap-px bg-white/5">
          {rest.map((t) => (
            <article key={t.name} className="bg-[oklch(0.12_0.015_240)] p-7">
              <Stars count={t.stars} />
              <blockquote className="mt-4 mb-4">
                <p className="font-[family-name:var(--font-hanken)] text-[oklch(0.60_0.005_240)] text-sm leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </blockquote>
              <footer className="font-[family-name:var(--font-hanken)] text-[oklch(0.40_0.005_240)] text-xs uppercase tracking-widest">
                {t.name} &nbsp;·&nbsp; {t.location} &nbsp;·&nbsp; {t.service}
              </footer>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center font-[family-name:var(--font-hanken)] text-[oklch(0.35_0.005_240)] text-xs uppercase tracking-widest">
          Google Reviews &nbsp;·&nbsp; Brampton, Ontario
        </p>
      </div>
    </section>
  );
}
