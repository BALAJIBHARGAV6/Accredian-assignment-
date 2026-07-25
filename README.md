# Accredian Enterprise — Landing Page (Clone Assignment)

A partial, from-scratch recreation of [enterprise.accredian.com](https://enterprise.accredian.com/), built for the Full Stack Developer Intern assignment. This is not a copy of the original template — it's an original design built around the same subject (B2B upskilling for enterprise teams), using my own copy, layout, and component structure.

**Live demo:** _add your Vercel URL here after deploying_
**Repo:** _add your GitHub URL here_

---

## Tech stack

- **Next.js 16** (App Router, `src/` directory)
- **React 19**, functional components + hooks only
- **TypeScript**
- **Tailwind CSS v4**
- **Next.js Route Handlers** for the lead-capture API (`/api/leads`)
- Deployed on **Vercel**

---

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

```bash
npm run build   # production build
npm run start   # serve the production build locally
```

No environment variables are required — the lead-capture endpoint is self-contained.

---

## Project structure

```
src/
  app/
    layout.tsx          # root layout, global metadata
    page.tsx             # composes all sections
    globals.css          # design tokens (color/type via CSS variables + Tailwind v4 @theme)
    api/leads/route.ts   # POST/GET handler for the lead capture form
  components/
    Navbar.tsx            # sticky nav + mobile menu
    Hero.tsx               # hero section + signature "capability dial" SVG
    StatsBar.tsx
    Programs.tsx           # program grid, built from ProgramCard
    Ladder.tsx              # "how it works" 4-step section with scroll-reveal
    Industries.tsx
    Testimonials.tsx        # client-side carousel
    LeadForm.tsx             # bonus: lead capture form, posts to /api/leads
    CtaBanner.tsx
    Footer.tsx
    ui/Button.tsx             # shared button (primary/secondary/ghost variants)
    ui/SectionHeading.tsx     # shared eyebrow + heading + description block
  lib/
    data.ts                    # all section content in one typed module
```

Sections are broken into individual components and driven by typed data in `src/lib/data.ts`, so adding a new program, testimonial, or industry is a one-line change rather than editing JSX.

---

## Approach

1. **Read the reference site's structure**, not its markup — the goal was to identify the *kind* of sections an enterprise upskilling landing page needs (hero, proof/stats, program catalog, process, social proof, lead capture, footer) rather than to copy classes or layout pixel-for-pixel.
2. **Grounded the content in real facts about Accredian**, sourced via web search (the live SPA doesn't expose text to a plain fetch): the real tagline ("Next-Gen Expertise for Your Enterprise"), the seven actual specialization tracks (Product & Innovation Hub, Gen-AI Mastery, Leadership Elevation, Tech & Data Insights, Operations Excellence, Digital Enterprise, Fintech), and the real academic partners (IIT, IIM, XLRI, SP Jain). Program descriptions, durations, and testimonial wording are original — copying the source site's actual marketing prose verbatim isn't something I'll do, both because the assignment brief explicitly says not to copy templates directly and because that text is someone else's copyrighted work.
3. **Designed a small token system first**: a navy ink + off-white paper palette with an indigo primary accent and a warm gold secondary accent, one display typeface role and one body role, plus a mono role for stats/labels — before writing any component.
4. **Built one signature visual** instead of decorating every section: the "capability dial" in the hero (an SVG gauge showing a skill-score lift) and the ladder-style "how it works" section, both tied directly to the actual subject matter (measuring and closing skill gaps) rather than generic numbered steps.
5. **Componentized early** — `Button` and `SectionHeading` are reused across every section; program cards, stat cards, and testimonials are all driven by data rather than hardcoded JSX, so the page scales without duplication.
6. **Added the bonus lead capture form**, wired to a real Next.js Route Handler (`/api/leads`) with server-side validation (required fields + email format) and inline client-side success/error states.
7. **Verified the production build** locally (`npm run build && npm run start`) and exercised the API route with a real POST request before calling it done.

### A note on fonts
`next/font/google` is used in most of my Next.js projects, but this sandbox's network policy blocks the Google Fonts fetch during build, so I switched to a curated system-font stack (`Avenir Next` / `Segoe UI` / `Inter` fallbacks) defined via CSS variables in `globals.css`. This keeps the build 100% reliable regardless of network policy. If you want the exact original typefaces, swap the `--font-display` / `--font-sans` / `--font-mono` values in `globals.css` for `next/font/google` imports (Space Grotesk / Inter / IBM Plex Mono pair nicely with this palette) — Vercel's build environment has unrestricted internet access, so that will work fine in production.

---

## AI usage

I used **Claude** throughout this build. Being transparent about where and how, as requested:

**Where AI helped:**
- Scaffolding the Next.js + Tailwind v4 project and getting the App Router file layout right.
- Drafting the initial design token system (palette, type roles, layout concept) and iterating on it against a "does this look like a generic AI template" self-check.
- Writing the bulk of the component code (Navbar, Hero, sections, the lead form, the API route) from an agreed structure/plan.
- Debugging a Tailwind v4 build failure caused by the sandbox blocking Google Fonts, and switching to a system-font fallback strategy.
- Drafting placeholder copy (headlines, program descriptions, testimonials) grounded in the "enterprise upskilling" subject.

**What I modified/would modify manually before submitting:**
- Replace the placeholder testimonials, company names, and stats with either real (anonymized, permissioned) data or clearly-labelled illustrative data.
- Swap in real font imports (see note above) and Accredian's actual brand palette/logo if this were a real client deliverable rather than a portfolio piece.
- Review and tighten copy voice section-by-section rather than accepting the first draft wholesale.
- Connect `/api/leads` to a real datastore (see below) instead of the in-memory mock.

---

## Improvements with more time

- **Persist leads properly.** The current `/api/leads` handler stores submissions in an in-memory array, which resets on every serverless cold start on Vercel — fine for a demo, not production. Next step: Postgres (e.g. via Vercel Postgres/Neon) or forward straight to a CRM (HubSpot/Salesforce) API.
- **Real font loading** via `next/font/google` (blocked only in this sandbox, not in a normal build environment).
- **CMS-driven content** — move `src/lib/data.ts` into a headless CMS (Sanity/Contentful) so programs/testimonials can be edited without a deploy.
- **Animation polish** — a proper page-load sequence and scroll-linked reveal for the hero dial, gated behind `prefers-reduced-motion` (the ladder section already does this).
- **Accessibility pass** — full keyboard-nav audit of the mobile menu and testimonial carousel, and an automated Lighthouse/axe check.
- **Testing** — component tests for the lead form's validation states and an integration test for the `/api/leads` route.
- **Analytics** — event tracking on CTA clicks and form submissions to actually evaluate conversion, which is the whole point of a page like this.

---

## Deployment

1. Push this repo to GitHub.
2. Import it into [Vercel](https://vercel.com/new) — no configuration needed, it's auto-detected as Next.js.
3. Deploy. No environment variables required.

---

*Built as a learning/assignment exercise. Not affiliated with or endorsed by Accredian.*
