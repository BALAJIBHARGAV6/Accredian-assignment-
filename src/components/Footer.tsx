import { credentials, programs } from "@/lib/data";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Stats", href: "#stats" },
  { label: "Accredian Edge", href: "#accredianEdge" },
  { label: "How It Works", href: "#cat" },
  { label: "FAQs", href: "#faqs" },
];

const companyLinks = ["About", "Careers", "Partners", "Blog"];

const socials = [
  { label: "LinkedIn", href: "#" },
  { label: "X", href: "#" },
  { label: "YouTube", href: "#" },
];

export default function Footer() {
  const leadership = credentials.find((c) => c.label === "Public leadership");

  return (
    <footer className="mt-auto bg-ink text-white">
      <div className="mx-auto max-w-6xl px-6 py-16">
        {/* Top: brand + CTA */}
        <div className="flex flex-col gap-8 border-b border-white/10 pb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-3xl font-semibold tracking-tight">
              Accredian <span className="text-accent-blue">Enterprise</span>
            </p>
            <p className="mt-3 max-w-md text-base leading-relaxed text-white/60">
              Structured, cohort-led learning programs that build job-ready,
              future-ready teams.
            </p>
            {leadership && (
              <p className="mt-4 text-sm text-white/40">
                Led by {leadership.value}
              </p>
            )}
          </div>
          <a
            href="#contact"
            className="inline-flex w-fit items-center rounded-full bg-accent-blue px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-blue-dark"
          >
            Enquire Now
          </a>
        </div>

        {/* Middle: link columns */}
        <div className="grid gap-10 border-b border-white/10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mono text-sm tracking-widest uppercase text-white/40">
              Quick Links
            </p>
            <ul className="mt-4 space-y-3 text-base text-white/70">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-sm tracking-widest uppercase text-white/40">
              Programs
            </p>
            <ul className="mt-4 space-y-3 text-base text-white/70">
              {programs.slice(0, 5).map((program) => (
                <li key={program.id}>
                  <a href="#programs" className="transition-colors hover:text-white">
                    {program.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-sm tracking-widest uppercase text-white/40">
              Company
            </p>
            <ul className="mt-4 space-y-3 text-base text-white/70">
              {companyLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="transition-colors hover:text-white">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-sm tracking-widest uppercase text-white/40">
              Contact
            </p>
            <div className="mt-4 space-y-3 text-base text-white/70">
              <a
                href="mailto:enterprise@accredian.com"
                className="block transition-colors hover:text-white"
              >
                enterprise@accredian.com
              </a>
              <p className="leading-relaxed text-white/50">
                4th Floor, 250, Phase IV, Udyog Vihar,
                <br />
                Sector 18, Gurugram, Haryana
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 pt-8 text-sm text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Accredian — a brand of FullStack
            Education Pvt Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="transition-colors hover:text-white">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Terms
            </a>
            <span className="hidden h-3 w-px bg-white/15 sm:block" />
            <div className="flex gap-4">
              {socials.map((s) => (
                <a key={s.label} href={s.href} className="transition-colors hover:text-white">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}