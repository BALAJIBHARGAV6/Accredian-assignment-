"use client";

import { useState } from "react";
import SectionHeading from "./ui/SectionHeading";
import { programTracks, programs, type Program } from "@/lib/data";

function ProgramCard({ program, index }: { program: Program; index: number }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper-raised p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-blue hover:shadow-[0_16px_40px_-20px_rgba(16,20,46,0.35)]">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 scale-x-0 bg-gradient-to-r from-accent-blue to-accent-gold transition-transform duration-300 origin-left group-hover:scale-x-100"
      />
      <div className="flex items-start justify-between">
        <p className="font-mono text-xs tracking-widest uppercase text-accent-blue">
          {program.track}
        </p>
        <span className="font-mono text-xs text-slate-light">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-3 font-display text-lg font-semibold text-ink">
        {program.title}
      </h3>
      <p className="mt-3 text-sm text-slate leading-relaxed flex-1">
        {program.outcome}
      </p>
      <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-xs text-slate-light">
        <span>{program.format}</span>
        <span className="font-mono">{program.duration}</span>
      </div>
    </article>
  );
}

export default function Programs() {
  const [activeTrack, setActiveTrack] = useState<(typeof programTracks)[number] | "All">("All");

  const visiblePrograms =
    activeTrack === "All"
      ? programs
      : programs.filter((program) => program.track === activeTrack);

  return (
    <section id="programs" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <SectionHeading
          eyebrow="Programs"
          title="Six tracks. One shared standard: a real outcome."
          description="Every track is cohort-based and closes with a capstone scoped to your organization's actual work — not a generic dataset or case study."
        />
        <div className="mt-10 flex flex-wrap gap-2 rounded-[1.5rem] border border-line bg-white/70 p-2 shadow-[0_16px_40px_-30px_rgba(16,20,46,0.35)] backdrop-blur">
          {(["All", ...programTracks] as const).map((track) => (
            <button
              key={track}
              type="button"
              onClick={() => setActiveTrack(track)}
              aria-pressed={activeTrack === track}
              className={`rounded-full border px-4 py-2 text-sm transition-all ${
                activeTrack === track
                  ? "border-accent-blue bg-accent-blue text-white shadow-[0_14px_24px_-20px_rgba(54,84,255,0.8)]"
                  : "border-transparent bg-transparent text-slate hover:border-line hover:bg-paper-raised hover:text-ink"
              }`}
            >
              {track}
            </button>
          ))}
        </div>
        <div className="mt-8 flex items-center justify-between gap-4 text-sm text-slate-light">
          <p>
            Showing <span className="font-medium text-ink">{visiblePrograms.length}</span>{" "}
            program{visiblePrograms.length === 1 ? "" : "s"}
          </p>
          <button
            type="button"
            onClick={() => setActiveTrack("All")}
            className="text-accent-blue transition-colors hover:text-accent-blue-dark"
          >
            Reset filter
          </button>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePrograms.map((program, i) => (
            <ProgramCard key={program.id} program={program} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
