"use client";

import SectionHeading from "./ui/SectionHeading";
import { ladder } from "@/lib/data";

export default function Ladder() {
  return (
    <section
      id="cat"
      className="border-b border-line bg-[radial-gradient(circle_at_top_left,rgba(54,84,255,0.1),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.98),rgba(239,246,255,0.9))]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20">
        <SectionHeading
          eyebrow="The CAT Framework"
          title="Our Proven Approach to Learning Excellence"
          description="How we deliver results that matter through a structured three-step approach to skill development."
        />

        <span id="howItWorks" />

        <div className="relative mt-12">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 300"
            className="pointer-events-none absolute inset-x-0 top-6 hidden h-[240px] w-full lg:block"
            preserveAspectRatio="none"
          >
            <path
              d="M40 180 C180 20, 330 20, 430 180 S700 340, 810 180 S1020 20, 1160 180"
              fill="none"
              stroke="rgba(54,84,255,0.95)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <circle cx="280" cy="70" r="12" fill="rgba(54,84,255,0.95)" />
            <circle cx="740" cy="180" r="12" fill="rgba(54,84,255,0.95)" />
            <circle cx="990" cy="120" r="12" fill="rgba(54,84,255,0.95)" />
          </svg>

          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                title: "Concept",
                text: "Foundational knowledge for deep subject understanding.",
                tag: "C",
              },
              {
                title: "Application",
                text: "Practical implementation through real-world scenarios.",
                tag: "A",
              },
              {
                title: "Tools",
                text: "Resources and techniques for effective skill mastery.",
                tag: "T",
              },
            ].map((item, index) => (
              <article
                key={item.title}
                className={`relative rounded-[2rem] border bg-white/95 px-8 py-10 text-center shadow-[0_20px_45px_-35px_rgba(16,20,46,0.38)] ${
                  index === 1 ? "lg:translate-y-8" : ""
                }`}
              >
                <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-accent-blue/20 bg-accent-blue/10 font-mono text-lg font-semibold text-accent-blue">
                  {item.tag}
                </span>
                <h3 className="mt-6 font-display text-[2.1rem] font-semibold tracking-[-0.03em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-lg leading-relaxed text-slate">{item.text}</p>
              </article>
            ))}
          </div>
        </div>

        {/* mt-16 lg:mt-24 restores breathing room now that the middle CAT
            card's lg:translate-y-8 no longer leaves a visual gap beneath it */}
        <div className="mt-16 grid gap-4 lg:mt-24 lg:grid-cols-4">
          {ladder.map((rung, index) => (
            <div
              key={rung.step}
              className={`rung-in rounded-[1.5rem] border p-6 shadow-[0_18px_40px_-32px_rgba(16,20,46,0.35)] backdrop-blur ${
                index === 0
                  ? "border-accent-blue/20 bg-[linear-gradient(180deg,rgba(54,84,255,0.12),rgba(255,255,255,0.98))]"
                  : index === 1
                    ? "border-accent-blue/20 bg-[linear-gradient(180deg,rgba(54,84,255,0.1),rgba(255,255,255,0.98))]"
                    : index === 2
                      ? "border-accent-blue/20 bg-[linear-gradient(180deg,rgba(54,84,255,0.08),rgba(255,255,255,0.98))]"
                      : "border-accent-blue/20 bg-[linear-gradient(180deg,rgba(54,84,255,0.06),rgba(255,255,255,0.98))]"
              }`}
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <p className="inline-flex rounded-full border border-white/60 bg-white/70 px-3 py-1 font-mono text-[10px] tracking-[0.24em] uppercase text-accent-blue">
                {rung.step}
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-ink">
                {rung.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate">
                {rung.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}