import Button from "./ui/Button";
import { trustLogos } from "@/lib/data";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-line bg-[radial-gradient(circle_at_top_left,rgba(54,84,255,0.12),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(54,84,255,0.08),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.94),rgba(239,246,255,0.9))]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(56% 46% at 86% 4%, rgba(54,84,255,0.16) 0%, rgba(54,84,255,0) 62%), radial-gradient(36% 36% at 12% 92%, rgba(232,163,61,0.16) 0%, rgba(232,163,61,0) 64%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-ink) 1px, transparent 1px), linear-gradient(90deg, var(--color-ink) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent-blue/15 bg-[linear-gradient(135deg,rgba(54,84,255,0.1),rgba(54,84,255,0.04))] px-3 py-1 text-[10px] font-mono tracking-[0.24em] uppercase text-accent-blue">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-blue" />
              Enterprise learning systems
            </div>
            <p
              className="hero-reveal mt-6 font-mono text-[11px] tracking-[0.28em] uppercase text-slate-light"
              style={{ animationDelay: "70ms" }}
            >
              Next-gen expertise for your enterprise
            </p>
            <h1
              className="hero-reveal mt-4 font-display text-4xl font-semibold leading-[0.98] tracking-[-0.05em] text-ink sm:text-5xl lg:text-[4.2rem]"
              style={{ animationDelay: "150ms" }}
            >
              Next-Gen Expertise For Your Enterprise
            </h1>
            <p
              className="hero-reveal mt-6 max-w-xl text-[1.05rem] leading-[1.8] text-slate"
              style={{ animationDelay: "230ms" }}
            >
              Cultivate high-performance teams through expert learning.
            </p>
            <div
              className="hero-reveal mt-8 flex flex-wrap gap-4"
              style={{ animationDelay: "310ms" }}
            >
              <Button href="#contact" variant="primary">
                Book a program consult
              </Button>
              <Button href="#programs" variant="ghost">
                View programs
              </Button>
            </div>

            <div className="hero-reveal mt-10" style={{ animationDelay: "390ms" }}>
              <p className="mb-4 font-mono text-[10px] tracking-[0.3em] uppercase text-slate-light">
                Trusted by faculty from
              </p>
              <div className="flex flex-wrap gap-3">
                {trustLogos.map((name) => (
                  <span
                    key={name}
                    className="rounded-full border border-line bg-[linear-gradient(135deg,rgba(54,84,255,0.06),rgba(255,255,255,0.96))] px-4 py-2 font-display text-sm font-semibold tracking-[0.04em] text-ink/80"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-accent-blue/15 bg-[radial-gradient(circle_at_top_left,rgba(54,84,255,0.1),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.98),rgba(239,246,255,0.95))] p-6 shadow-[0_18px_50px_-36px_rgba(16,20,46,0.3)] sm:p-8">
            <div className="rounded-[1.5rem] border border-line bg-white p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-accent-blue">
                  Our Track Record
                </p>
                <span className="rounded-full border border-accent-blue/20 bg-accent-blue/8 px-3 py-1 font-mono text-[10px] tracking-[0.18em] uppercase text-accent-blue">
                  live
                </span>
              </div>
              <div className="mt-5 grid gap-3">
                {[
                  ["10K+", "Professionals trained for exceptional career success"],
                  ["200+", "Sessions delivered with unmatched learning excellence"],
                  ["5K+", "Active learners engaged in dynamic courses"],
                ].map(([step, label]) => (
                  <div key={step} className="flex items-center gap-4 rounded-2xl border border-line bg-[linear-gradient(135deg,rgba(54,84,255,0.08),rgba(54,84,255,0.03))] px-4 py-4">
                    <span className="font-mono text-xs tracking-[0.22em] uppercase text-accent-blue">
                      {step}
                    </span>
                    <span className="text-sm font-medium text-ink">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
