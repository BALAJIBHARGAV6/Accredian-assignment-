"use client";

import { useState } from "react";
import Button from "./ui/Button";
import { faqGroups } from "@/lib/data";

type QA = { question: string; answer: string };

/* Original Q&A copy written for this rebuild, keyed by the real faqGroups
   titles from data.ts. If a group's title doesn't have a match below, it
   falls back to a single generic entry rather than crashing or rendering
   nothing — same defensive pattern as the Testimonials fix. */
const faqContent: Record<string, QA[]> = {
  "About the Course": [
    {
      question: "What formats are the programs delivered in?",
      answer:
        "Most tracks run as live, cohort-based sessions with mentor pods in between. A few — like Operations Excellence and Digital Enterprise — are self-paced with scheduled mentor check-ins, so teams with shift-based or distributed schedules can still complete them together.",
    },
    {
      question: "Do participants receive a certificate?",
      answer:
        "Yes — everyone who completes the capstone project receives a program completion certificate. For teams that want it, we can also provide a skill-level readout suitable for internal review cycles.",
    },
    {
      question: "Can programs be customized to our tech stack or tools?",
      answer:
        "That's the default, not an add-on. The design phase maps the curriculum to your actual tools, codebase, and live projects before a cohort starts, rather than teaching against a generic dataset or case study.",
    },
  ],
  "About the Delivery": [
    {
      question: "How are live sessions scheduled?",
      answer:
        "Session times are agreed with your team leads before the cohort starts, and typically run once or twice a week outside core delivery hours. Recordings are available for anyone who misses a live session.",
    },
    {
      question: "What support do managers get during the program?",
      answer:
        "Managers get a weekly progress view for their cohort — attendance, milestone completion, and any participants who may need extra support — so there are no surprises at the capstone review.",
    },
    {
      question: "What happens if a participant misses a session?",
      answer:
        "They can catch up via the recording and async materials, and mentor pods cover any gaps in the following week's session. Missing one session doesn't block progress on the rest of the cohort.",
    },
  ],
  Miscellaneous: [
    {
      question: "What's the minimum cohort size?",
      answer:
        "Cohorts typically start at 12–15 participants, which keeps mentor pods small enough to be useful. Smaller pilot groups can be arranged for a first engagement.",
    },
    {
      question: "Do you offer enterprise billing options?",
      answer:
        "Yes — enterprise engagements are typically invoiced per cohort or on an annual license basis, with procurement handled directly by our enterprise team rather than a self-serve checkout.",
    },
    {
      question: "How is data handled during the initial skill diagnostic?",
      answer:
        "The diagnostic only collects role- and skill-level information needed to design the curriculum — it isn't used for individual performance scoring, and results are shared with your L&D lead before anyone else.",
    },
  ],
};

const fallbackQA: QA[] = [
  {
    question: "Have a question that's not listed here?",
    answer: "Reach out below and a program lead will get back to you directly.",
  },
];

export default function Faqs() {
  const groups = faqGroups.length > 0 ? faqGroups : [{ title: "General" }];
  const [activeGroup, setActiveGroup] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const activeTitle = groups[activeGroup]?.title ?? "General";
  const items = faqContent[activeTitle] ?? fallbackQA;

  function selectGroup(i: number) {
    setActiveGroup(i);
    setOpenIndex(0);
  }

  return (
    <section
      id="faqs"
      className="border-b border-line bg-[radial-gradient(circle_at_top_left,rgba(54,84,255,0.08),transparent_28%),linear-gradient(180deg,rgba(239,246,255,0.7),rgba(255,255,255,0.98))]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="inline-flex rounded-full border border-accent-blue/15 bg-accent-blue/8 px-3 py-1 font-mono text-xs tracking-[0.2em] uppercase text-accent-blue">
            Frequently Asked Questions
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.35rem]">
            Everything your team might ask
          </h2>
        </div>

        {/* Category tabs */}
        <div className="mt-8 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {groups.map((group, i) => (
            <button
              key={group.title}
              type="button"
              onClick={() => selectGroup(i)}
              className={`flex-none rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
                i === activeGroup
                  ? "border-accent-blue bg-accent-blue text-white"
                  : "border-line bg-white text-slate hover:border-accent-blue/40 hover:text-ink"
              }`}
            >
              {group.title}
            </button>
          ))}
        </div>

        {/* Accordion */}
        <div className="mt-6 divide-y divide-line rounded-[1.5rem] border border-line bg-white shadow-[0_12px_32px_-30px_rgba(16,20,46,0.35)]">
          {items.map((item, i) => {
            const open = openIndex === i;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-base font-semibold text-ink sm:text-lg">
                    {item.question}
                  </span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`h-5 w-5 flex-none text-accent-blue transition-transform duration-300 ${
                      open ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {/* Height-animated via CSS grid-template-rows — no JS
                    measuring, no scroll-timing dependency. */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-base leading-relaxed text-slate">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button href="#contact" variant="primary">
            Enquire Now
          </Button>
          <p className="text-sm text-slate">Speak with our Advisor</p>
        </div>
      </div>
    </section>
  );
}