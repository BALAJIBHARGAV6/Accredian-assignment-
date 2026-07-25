export type Program = {
  id: string;
  track: string;
  title: string;
  format: string;
  duration: string;
  outcome: string;
};

export const programTracks = [
  "Product",
  "AI",
  "Leadership",
  "Data & AI",
  "Operations",
  "Digital",
  "Finance",
] as const;

// Specialization names below reflect Accredian Enterprise's actual published
// track names (sourced via web search, since the live site is a JS SPA that
// doesn't expose text to a plain fetch). Descriptions, formats, and durations
// are original copy written for this rebuild, not copied from the source.
export const programs: Program[] = [
  {
    id: "product-innovation",
    track: "Product",
    title: "Product & Innovation Hub",
    format: "Cohort-based · Live",
    duration: "12 weeks",
    outcome: "Teams run a full discovery-to-launch cycle on a live roadmap item.",
  },
  {
    id: "gen-ai-mastery",
    track: "AI",
    title: "Gen-AI Mastery",
    format: "Cohort-based · Live + async",
    duration: "10 weeks",
    outcome: "Teams ship a working LLM-powered workflow inside an existing product.",
  },
  {
    id: "leadership-elevation",
    track: "Leadership",
    title: "Leadership Elevation",
    format: "Cohort-based · Live",
    duration: "8 weeks",
    outcome: "New and first-time managers run their first review cycle with a coach on call.",
  },
  {
    id: "tech-data-insights",
    track: "Data & AI",
    title: "Tech & Data Insights",
    format: "Cohort-based · Live + async",
    duration: "16 weeks",
    outcome: "Teams ship an analytics or ML model tied to a real business KPI.",
  },
  {
    id: "operations-excellence",
    track: "Operations",
    title: "Operations Excellence",
    format: "Self-paced + mentor pods",
    duration: "10 weeks",
    outcome: "Ops leads redesign one live process for measurable throughput gains.",
  },
  {
    id: "digital-enterprise",
    track: "Digital",
    title: "Digital Enterprise",
    format: "Self-paced + mentor pods",
    duration: "12 weeks",
    outcome: "Teams scope and pitch a digital-transformation roadmap for their function.",
  },
  {
    id: "fintech",
    track: "Finance",
    title: "Fintech",
    format: "Cohort-based · Live",
    duration: "10 weeks",
    outcome: "Finance teams build a working model used in an actual planning cycle.",
  },
];

export type Stat = {
  value: string;
  label: string;
};

export const stats: Stat[] = [
  {
    value: "10K+",
    label: "Professionals trained for exceptional career success",
  },
  {
    value: "200+",
    label: "Sessions delivered with unmatched learning excellence",
  },
  {
    value: "5K+",
    label: "Active learners engaged in dynamic courses",
  },
];

export type Credential = {
  label: string;
  value: string;
  note: string;
};

export const credentials: Credential[] = [
  {
    label: "Year of inception",
    value: "2018",
    note: "Listed on Accredian's public About page.",
  },
  {
    label: "Head office",
    value: "Gurugram, Haryana",
    note: "Public office address for the enterprise business.",
  },
  {
    label: "Public leadership",
    value: "Manvender Singh · Nikhil Bhogaraju · Suchit Majumdar",
    note: "CEO, COO, and CPO named on the public About page.",
  },
];

export const trustLogos: string[] = ["REL", "HCL", "IBM", "CRIF", "ADP", "Bayer"];

export type EdgeDomain = { name: string };

export const edgeDomains: EdgeDomain[] = [
  { name: "Product & Innovation Hub" },
  { name: "Gen-AI Mastery" },
  { name: "Leadership Elevation" },
  { name: "Tech & Data Insights" },
  { name: "Operations Excellence" },
  { name: "Digital Enterprise" },
  { name: "Fintech Innovation Lab" },
];

export type Segmentation = { title: string; items: string[] };

export const segmentation: Segmentation[] = [
  {
    title: "Program Specific",
    items: ["Certificate", "Executive", "Post Graduate Certificate"],
  },
  {
    title: "Industry Specific",
    items: ["IT", "Healthcare", "Retail", "Finance", "Education", "Manufacturing"],
  },
  {
    title: "Topic Specific",
    items: ["Machine Learning", "Design", "Analytics", "Cybersecurity", "Cloud"],
  },
  {
    title: "Level Specific",
    items: ["Senior Leadership", "Mid-Career Professionals", "Freshers"],
  },
];

export const audiences: Segmentation[] = [
  {
    title: "Tech Professionals",
    items: ["Enhance expertise, embrace tech, drive innovation."],
  },
  {
    title: "Non-Tech Professionals",
    items: ["Adapt digitally, collaborate in tech environments."],
  },
  {
    title: "Emerging Professionals",
    items: ["Develop powerful skills for rapid career growth."],
  },
  {
    title: "Senior Professionals",
    items: ["Strengthen leadership, enhance strategic decisions."],
  },
];

export type Rung = {
  step: string;
  title: string;
  description: string;
};

// The flow is inspired by the public enterprise page but the wording is
// rewritten so the demo is not a direct clone of live marketing copy.
export const ladder: Rung[] = [
  {
    step: "01",
    title: "Discover",
    description:
      "We map current skill levels against the roles you're hiring or promoting into, using a short diagnostic with your team leads.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "A curriculum lead builds the cohort plan around your tooling, codebase, and real projects — not generic case studies.",
  },
  {
    step: "03",
    title: "Deliver",
    description:
      "Live sessions, mentor pods, and async work run over 8–20 weeks. Managers get a weekly view of cohort progress.",
  },
  {
    step: "04",
    title: "Measure",
    description:
      "Each cohort closes with a capstone tied to a real KPI, plus a skill-level readout you can use in review cycles.",
  },
];

export type Industry = { name: string };

// Industry names are public positioning cues from the enterprise page; the
// grid labels are kept concise for this rebuild.
export const industries: Industry[] = [
  { name: "Financial Services" },
  { name: "Healthcare & Life Sciences" },
  { name: "Retail & E-commerce" },
  { name: "Manufacturing" },
  { name: "IT Services" },
  { name: "Telecom" },
];

export type Testimonial = {
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process.",
  },
  {
    quote:
      "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way.",
  },
  {
    quote:
      "Choosing Accredian for the learning & development of our employees was a beneficial decision. The value derived from the course is immense & their support team is always there to help our employees.",
  },
];

export type FAQGroup = { title: string };

export const faqGroups: FAQGroup[] = [
  { title: "About the Course" },
  { title: "About the Delivery" },
  { title: "Miscellaneous" },
];

export const catSteps = [
  {
    step: "1",
    title: "Skill Gap Analysis",
    description: "Assess team skill gaps and developmental needs.",
  },
  {
    step: "2",
    title: "Customized Training Plan",
    description: "Create a tailored roadmap addressing organizational goals.",
  },
  {
    step: "3",
    title: "Flexible Program Delivery",
    description: "Deliver adaptable programs aligned with industry and organizational needs.",
  },
];
