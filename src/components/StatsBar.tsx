"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { stats } from "@/lib/data";

/* ---------- reveal trigger: IntersectionObserver + guaranteed fallback ----------
   Same lesson as the Ladder fix: never rely solely on the observer firing at
   the right moment (deep links, fast scroll, and smooth-scroll jumps can all
   make it miss). A timeout guarantees the animation always eventually plays. */
function useRevealOnce(fallbackMs = 1200) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(el);

    const fallback = setTimeout(() => setVisible(true), fallbackMs);
    return () => {
      observer.disconnect();
      clearTimeout(fallback);
    };
  }, [fallbackMs]);

  return { ref, visible };
}

/* ---------- count-up: parses "10K+", "200+", "92%", "4.7/5", etc. ---------- */
function useCountUp(rawValue: string, start: boolean, durationMs = 1600) {
  const match = rawValue.match(/^(\d+(?:\.\d+)?)/);
  const numeric = match ? parseFloat(match[1]) : null;
  const suffix = match ? rawValue.slice(match[0].length) : "";
  const decimals = match && match[1].includes(".") ? match[1].split(".")[1].length : 0;

  const [display, setDisplay] = useState(numeric === null ? rawValue : (0).toFixed(decimals));

  useEffect(() => {
    if (!start || numeric === null) return;
    let raf: number;
    const startTime = performance.now();

    function tick(now: number) {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setDisplay((numeric as number * eased).toFixed(decimals));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay((numeric as number).toFixed(decimals));
      }
    }

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, numeric, durationMs, decimals]);

  return numeric === null ? rawValue : `${display}${suffix}`;
}

/* ---------- icons, matched by keyword in the label (defensive fallback) ---------- */
function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}
const GradCapIcon = () => (
  <Icon>
    <path d="m2 9 10-5 10 5-10 5-10-5Z" />
    <path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />
  </Icon>
);
const CalendarIcon = () => (
  <Icon>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4" />
    <path d="m9 15 2 2 4-4" />
  </Icon>
);
const UsersIcon = () => (
  <Icon>
    <circle cx="9" cy="8" r="3" />
    <path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5" />
    <circle cx="17" cy="8.5" r="2.2" />
    <path d="M15.5 14c2.4.3 4 2 4 5" />
  </Icon>
);
const SparkIcon = () => (
  <Icon>
    <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
    <path d="M12 8a4 4 0 0 0 4 4 4 4 0 0 0-4 4 4 4 0 0 0-4-4 4 4 0 0 0 4-4Z" />
  </Icon>
);

function iconFor(label: string) {
  const l = label.toLowerCase();
  if (l.includes("professional") || l.includes("trained")) return <GradCapIcon />;
  if (l.includes("session")) return <CalendarIcon />;
  if (l.includes("learner") || l.includes("student")) return <UsersIcon />;
  return <SparkIcon />;
}

export default function StatsBar() {
  const { ref, visible } = useRevealOnce();

  return (
    <section
      id="stats"
      className="border-b border-line bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(239,246,255,0.75))]"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="inline-flex rounded-full border border-accent-blue/15 bg-accent-blue/8 px-3 py-1 font-mono text-xs tracking-[0.2em] uppercase text-accent-blue">
            Our Track Record
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.35rem]">
            The Numbers Behind Our Success
          </h2>
        </div>

        <div ref={ref} className="mt-8 grid gap-4 sm:grid-cols-3">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} start={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({
  stat,
  index,
  start,
}: {
  stat: { value: string; label: string };
  index: number;
  start: boolean;
}) {
  const counted = useCountUp(stat.value, start, 1400 + index * 150);

  return (
    <article
      className={`group relative overflow-hidden rounded-[1.5rem] border px-6 py-7 shadow-[0_14px_36px_-28px_rgba(16,20,46,0.3)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(16,20,46,0.3)] ${
        index === 0
          ? "border-accent-blue/20 bg-[linear-gradient(180deg,rgba(54,84,255,0.1),rgba(255,255,255,0.98))]"
          : index === 1
            ? "border-accent-blue/20 bg-[linear-gradient(180deg,rgba(54,84,255,0.08),rgba(255,255,255,0.98))]"
            : "border-accent-blue/20 bg-[linear-gradient(180deg,rgba(54,84,255,0.06),rgba(255,255,255,0.98))]"
      }`}
    >
      {/* faint oversized watermark numeral for editorial depth */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 -top-5 select-none font-mono text-[5.5rem] font-bold leading-none text-accent-blue/[0.05]"
      >
        {stat.value.replace(/[^\dA-Za-z]/g, "")}
      </span>

      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-accent-blue to-accent-gold transition-transform duration-300 group-hover:scale-x-100"
      />

      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent-blue/15 bg-white text-accent-blue">
        {iconFor(stat.label)}
      </span>

      <p className="relative mt-4 font-mono text-3xl font-semibold tabular-nums tracking-tight text-ink sm:text-[2.25rem]">
        {counted}
      </p>
      <p className="mt-3 text-base leading-relaxed text-slate">{stat.label}</p>
    </article>
  );
}