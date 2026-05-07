"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What areas do you serve?",
    a: "Smart GTA Painting serves Brampton, Mississauga, Toronto, and the broader GTA. If you're not sure whether we cover your neighbourhood, call us at 647-771-1308 and we'll confirm right away.",
  },
  {
    q: "Do you paint condos?",
    a: "Yes, and it's a speciality. We understand condo-specific requirements: elevator booking windows, building regulations, suite access, and minimising disruption to neighbours. We've done full condo repaints across the GTA.",
  },
  {
    q: "What are your hours?",
    a: "We're available 7am to 10pm, 7 days a week. That extended availability exists because our clients include condo buildings with restricted elevator windows, commercial spaces that need evening work, and homeowners with daytime schedules.",
  },
  {
    q: "Do you offer free quotes?",
    a: "Yes. We visit, assess the project, and give you a clear, competitive quote at no charge. You'll know the price before any work starts.",
  },
  {
    q: "What does surface prep include?",
    a: "Hole and crack filling, light sanding where surfaces need it, masking tape on edges and trim, and primer applied where required. We don't skip prep — it's where the quality of the final finish is determined.",
  },
  {
    q: "Are your prices competitive?",
    a: "Yes. Multiple clients specifically mention the economical pricing in their reviews. We don't charge a GTA premium for the same quality of work available elsewhere — we charge a fair price and deliver a professional result.",
  },
  {
    q: "How long does a typical painting project take?",
    a: "It depends on scope. A single room can be done in a day. A full condo interior typically takes 2–3 days. We confirm the timeline at the consult and stick to it.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="py-28 bg-[oklch(0.12_0.015_240)]"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-16">
          {/* Left */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[oklch(0.55_0.14_235)] mb-4">
              FAQ
            </p>
            <h2
              id="faq-heading"
              className="font-[family-name:var(--font-oswald)] font-700 text-4xl uppercase text-white leading-tight tracking-tight mb-6"
              style={{ fontWeight: 700 }}
            >
              Common Questions
            </h2>
            <p className="font-[family-name:var(--font-hanken)] text-[oklch(0.50_0.005_240)] text-sm leading-relaxed mb-8">
              Still have questions? Call Sharan directly — same day response guaranteed.
            </p>
            <a
              href="tel:+16477711308"
              className="inline-flex items-center gap-2 px-5 py-3 border border-[oklch(0.55_0.14_235)] text-[oklch(0.65_0.14_235)] font-[family-name:var(--font-hanken)] font-semibold text-xs uppercase tracking-widest transition-all duration-150 hover:bg-[oklch(0.55_0.14_235)] hover:text-white active:scale-[0.97]"
            >
              647-771-1308
            </a>
          </div>

          {/* Right: accordion */}
          <div className="lg:col-span-2 space-y-px">
            {faqs.map((faq, i) => (
              <div key={i} className="border-t border-white/5">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={open === i}
                  aria-controls={`faq-answer-${i}`}
                >
                  <span className="font-[family-name:var(--font-hanken)] font-600 text-[oklch(0.85_0.006_240)] text-sm" style={{ fontWeight: 600 }}>
                    {faq.q}
                  </span>
                  <span
                    className={`shrink-0 text-[oklch(0.55_0.14_235)] transition-transform duration-200 ${open === i ? "rotate-45" : ""}`}
                    aria-hidden="true"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                  </span>
                </button>
                <div
                  id={`faq-answer-${i}`}
                  className={`overflow-hidden transition-all duration-200 ${open === i ? "max-h-48" : "max-h-0"}`}
                >
                  <p className="pb-5 font-[family-name:var(--font-hanken)] text-[oklch(0.55_0.005_240)] text-sm leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
            <div className="border-t border-white/5" />
          </div>
        </div>
      </div>
    </section>
  );
}
