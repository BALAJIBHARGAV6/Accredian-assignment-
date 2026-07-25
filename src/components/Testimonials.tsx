"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SectionHeading from "./ui/SectionHeading";
import { testimonials } from "@/lib/data";

const AUTOPLAY_MS = 6000;

export default function Testimonials() {
  const count = testimonials.length;
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const paused = hovered || userInteracted;

  const goTo = useCallback(
    (i: number) => setIndex(((i % count) + count) % count),
    [count]
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  // autoplay
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, count]);

  function manualGoTo(i: number) {
    goTo(i);
    setUserInteracted(true);
  }

  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }
  function onTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 40) {
      manualGoTo(delta > 0 ? index - 1 : index + 1);
    }
    touchStartX.current = null;
  }

  return (
    <section
      id="testimonials"
      className="border-b border-line bg-[radial-gradient(circle_at_top_right,rgba(54,84,255,0.1),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(54,84,255,0.06),transparent_28%),linear-gradient(180deg,rgba(239,246,255,0.72),rgba(255,255,255,0.98))]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Testimonials" title="Testimonials from Our Partners" />
          <div className="hidden gap-2 sm:flex">
            <NavButton direction="prev" onClick={() => manualGoTo(index - 1)} />
            <NavButton direction="next" onClick={() => manualGoTo(index + 1)} />
          </div>
        </div>

        <div
          className="relative mt-10 overflow-hidden rounded-[1.75rem] border border-accent-blue/15 bg-white/70 shadow-[0_30px_70px_-45px_rgba(16,20,46,0.4)] backdrop-blur"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {testimonials.map((t, i) => (
              <article key={i} className="w-full flex-none px-8 py-12 sm:px-14 sm:py-16">
                <div className="flex items-start justify-between gap-6">
                  <svg
                    width="40"
                    height="32"
                    viewBox="0 0 40 32"
                    fill="none"
                    className="flex-none text-accent-blue/30"
                    aria-hidden="true"
                  >
                    <path
                      d="M16.6 0C7.4 3.7 0 12.3 0 21.4 0 27.4 4.3 32 10.2 32c5.4 0 9.4-4 9.4-9.2 0-4.8-3.4-8.4-7.8-8.4-.9 0-1.7.1-2.2.3C10.7 8.6 15 4.4 21 2.1L16.6 0Zm22.4 0c-9.2 3.7-16.6 12.3-16.6 21.4C22.4 27.4 26.7 32 32.6 32c5.4 0 9.4-4 9.4-9.2 0-4.8-3.4-8.4-7.8-8.4-.9 0-1.7.1-2.2.3C33.1 8.6 37.4 4.4 43.4 2.1L39 0Z"
                      fill="currentColor"
                    />
                  </svg>
                  <span className="rounded-full border border-accent-blue/20 bg-accent-blue/5 px-3 py-1 font-mono text-[10px] tracking-[0.2em] uppercase text-accent-blue">
                    Enterprise Partner {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-6 max-w-2xl font-display text-xl font-medium leading-snug text-ink sm:text-2xl">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </article>
            ))}
          </div>

          <div className="absolute inset-x-0 bottom-0 h-1 bg-line/60">
            <div
              key={index}
              className="h-full bg-accent-blue"
              style={{
                animation: `testimonial-progress ${AUTOPLAY_MS}ms linear forwards`,
                animationPlayState: paused ? "paused" : "running",
              }}
            />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => manualGoTo(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-8 bg-accent-blue" : "w-1.5 bg-line hover:bg-slate-light"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2 sm:hidden">
            <NavButton direction="prev" onClick={() => manualGoTo(index - 1)} />
            <NavButton direction="next" onClick={() => manualGoTo(index + 1)} />
          </div>
        </div>
      </div>
    </section>
  );
}

function NavButton({
  direction,
  onClick,
}: {
  direction: "prev" | "next";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous testimonial" : "Next testimonial"}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink shadow-[0_10px_24px_-18px_rgba(16,20,46,0.35)] transition-transform hover:-translate-y-0.5 hover:border-accent-blue"
    >
      {direction === "prev" ? "←" : "→"}
    </button>
  );
}