import type { ReactNode } from "react";
import SectionHeading from "./ui/SectionHeading";
import { audiences, edgeDomains, segmentation, type Segmentation } from "@/lib/data";

/* ---------- minimal inline icon set (no new dependency) ---------- */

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

const RocketIcon = () => (
  <Icon>
    <path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2" />
    <path d="M12 15a15 15 0 0 0 7-11 15 15 0 0 0-11 7l4 4Z" />
    <circle cx="14" cy="9" r="1.3" fill="currentColor" stroke="none" />
    <path d="M9 12 6.5 9.5" />
    <path d="M12 15l2.5 2.5" />
  </Icon>
);
const SparkleIcon = () => (
  <Icon>
    <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
    <path d="M12 8a4 4 0 0 0 4 4 4 4 0 0 0-4 4 4 4 0 0 0-4-4 4 4 0 0 0 4-4Z" />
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
const ChartIcon = () => (
  <Icon>
    <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
  </Icon>
);
const GearIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="3.2" />
    <path d="M12 3v2.4M12 18.6V21M4.2 12H1.8M22.2 12h-2.4M6 6l1.7 1.7M16.3 16.3 18 18M18 6l-1.7 1.7M7.7 16.3 6 18" />
  </Icon>
);
const GlobeIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
  </Icon>
);
const LandmarkIcon = () => (
  <Icon>
    <path d="M3 21h18M4 21V10M20 21V10M2 10l10-6 10 6M8 21v-7M12 21v-7M16 21v-7" />
  </Icon>
);
const AwardIcon = () => (
  <Icon>
    <circle cx="12" cy="8" r="5" />
    <path d="M8.5 12.5 7 21l5-3 5 3-1.5-8.5" />
  </Icon>
);
const BuildingIcon = () => (
  <Icon>
    <rect x="4" y="3" width="10" height="18" />
    <path d="M14 8h6v13h-6" />
    <path d="M7 7h1M7 11h1M7 15h1M10.5 7h1M10.5 11h1M10.5 15h1" />
  </Icon>
);
const BookIcon = () => (
  <Icon>
    <path d="M4 5.5c2.5-1.5 5.5-1.5 8 0v14c-2.5-1.5-5.5-1.5-8 0Z" />
    <path d="M20 5.5c-2.5-1.5-5.5-1.5-8 0v14c2.5-1.5 5.5-1.5 8 0Z" />
  </Icon>
);
const TrendIcon = () => (
  <Icon>
    <path d="m3 17 6-6 4 4 8-8" />
    <path d="M15 7h6v6" />
  </Icon>
);
const CodeIcon = () => (
  <Icon>
    <path d="m9 8-5 4 5 4M15 8l5 4-5 4" />
  </Icon>
);
const BriefcaseIcon = () => (
  <Icon>
    <rect x="3" y="7.5" width="18" height="12" rx="1.5" />
    <path d="M8 7.5V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1.5M3 12.5h18" />
  </Icon>
);
const CrownIcon = () => (
  <Icon>
    <path d="m4 18 -1.4-9L7 12l5-6 5 6 4.4-3L20 18Z" />
    <path d="M4 18h16" />
  </Icon>
);

const domainIcons: Record<string, () => ReactNode> = {
  "Product & Innovation Hub": RocketIcon,
  "Gen-AI Mastery": SparkleIcon,
  "Leadership Elevation": UsersIcon,
  "Tech & Data Insights": ChartIcon,
  "Operations Excellence": GearIcon,
  "Digital Enterprise": GlobeIcon,
  "Fintech Innovation Lab": LandmarkIcon,
};

const segmentIcons: Record<string, () => ReactNode> = {
  "Program Specific": AwardIcon,
  "Industry Specific": BuildingIcon,
  "Topic Specific": BookIcon,
  "Level Specific": TrendIcon,
};

const audienceIcons: Record<string, () => ReactNode> = {
  "Tech Professionals": CodeIcon,
  "Non-Tech Professionals": BriefcaseIcon,
  "Emerging Professionals": RocketIcon,
  "Senior Professionals": CrownIcon,
};

function resolveIcon(map: Record<string, () => ReactNode>, key: string) {
  const Cmp = map[key] ?? SparkleIcon;
  return <Cmp />;
}

/* ---------- shared bits ---------- */

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-accent-blue/15 bg-accent-blue/8 px-3 py-1 font-mono text-xs tracking-[0.2em] uppercase text-accent-blue">
      <span className="h-1.5 w-1.5 rounded-full bg-accent-blue" />
      {children}
    </p>
  );
}

function IconTile({ children }: { children: ReactNode }) {
  return (
    <span className="flex h-11 w-11 flex-none items-center justify-center rounded-2xl border border-accent-blue/15 bg-[linear-gradient(135deg,rgba(54,84,255,0.14),rgba(124,140,255,0.06))] text-accent-blue transition-colors duration-300 group-hover:bg-accent-blue group-hover:text-white">
      {children}
    </span>
  );
}

/* ---------- section ---------- */

export default function Industries() {
  return (
    <section
      id="accredianEdge"
      className="relative overflow-hidden border-b border-line bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(239,246,255,0.72))]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-ink) 1px, transparent 1px), linear-gradient(90deg, var(--color-ink) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <div className="mx-auto max-w-6xl px-6 py-20">
        <SectionHeading
          eyebrow="The Accredian Edge"
          title="Key Aspects of Our Strategic Training"
          description="Specialized programs designed to fuel innovation across roles, industries, topics, and levels."
        />

        <div className="mt-14 space-y-16">
          {/* Domain expertise */}
          <div>
            <Eyebrow>Our Domain Expertise</Eyebrow>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {edgeDomains.map((domain, index) => (
                <div
                  key={domain.name}
                  className="reveal-up group relative overflow-hidden rounded-[1.35rem] border border-accent-blue/15 bg-white/90 px-6 py-6 shadow-[0_12px_32px_-30px_rgba(16,20,46,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-accent-blue/50 hover:shadow-[0_24px_48px_-28px_rgba(16,20,46,0.35)]"
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-accent-blue to-accent-gold transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <div className="flex items-start justify-between">
                    <IconTile>{resolveIcon(domainIcons, domain.name)}</IconTile>
                    <span className="font-mono text-xs text-slate-light">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-4 font-display text-lg font-semibold text-ink">
                    {domain.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Course segmentation */}
          <div>
            <Eyebrow>Tailored Course Segmentation</Eyebrow>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-slate">
              Explore custom-fit courses designed to address every professional focus.
            </p>
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              {segmentation.map((segment: Segmentation, index) => (
                <div
                  key={segment.title}
                  className="reveal-up group rounded-[1.5rem] border border-accent-blue/15 bg-white/90 p-6 shadow-[0_12px_32px_-30px_rgba(16,20,46,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-accent-blue/50"
                  style={{ animationDelay: `${index * 90}ms` }}
                >
                  <div className="flex items-center gap-3">
                    <IconTile>{resolveIcon(segmentIcons, segment.title)}</IconTile>
                    <p className="font-display text-lg font-semibold text-ink">
                      {segment.title}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {segment.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-line bg-paper px-3.5 py-1.5 text-sm text-slate transition-colors duration-200 group-hover:border-accent-blue/30"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Strategic skill enhancement */}
          <div>
            <Eyebrow>Strategic Skill Enhancement</Eyebrow>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {audiences.map((audience, index) => (
                <div
                  key={audience.title}
                  className="reveal-up group relative flex flex-col items-start rounded-[1.35rem] border border-accent-blue/15 bg-white/90 px-5 py-6 shadow-[0_12px_32px_-30px_rgba(16,20,46,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-accent-blue/50"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <IconTile>{resolveIcon(audienceIcons, audience.title)}</IconTile>
                  <p className="mt-4 font-display text-lg font-semibold text-ink">
                    {audience.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {audience.items[0]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}