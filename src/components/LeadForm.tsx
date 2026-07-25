"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import SectionHeading from "./ui/SectionHeading";
import Button from "./ui/Button";

type Status = "idle" | "submitting" | "success" | "error";

type FieldErrors = Partial<Record<"name" | "workEmail" | "company" | "teamSize", string>>;

const trustPoints = [
  { value: "48h", label: "response window" },
  { value: "1", label: "program lead assigned" },
  { value: "3", label: "working inputs needed" },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ---------- minimal inline icons (kept local to this file, no dependency) ---------- */

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[18px] w-[18px]"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}
const PersonIcon = () => (
  <Icon>
    <circle cx="12" cy="8" r="3.2" />
    <path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6" />
  </Icon>
);
const MailIcon = () => (
  <Icon>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m4 7 8 6 8-6" />
  </Icon>
);
const BuildingIcon = () => (
  <Icon>
    <rect x="4" y="3" width="10" height="18" />
    <path d="M14 8h6v13h-6" />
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
const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" aria-hidden="true">
    <circle cx="12" cy="12" r="11" className="fill-emerald-50 stroke-emerald-500" strokeWidth={1.5} />
    <path d="m7.5 12.5 3 3 6-6" stroke="currentColor" className="text-emerald-600" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  function validate(payload: Record<string, FormDataEntryValue | null>): FieldErrors {
    const errors: FieldErrors = {};
    if (!String(payload.name ?? "").trim()) errors.name = "Enter your full name.";
    const email = String(payload.workEmail ?? "").trim();
    if (!email) errors.workEmail = "Enter your work email.";
    else if (!EMAIL_RE.test(email)) errors.workEmail = "Enter a valid email address.";
    if (!String(payload.company ?? "").trim()) errors.company = "Enter your company name.";
    if (!String(payload.teamSize ?? "").trim()) errors.teamSize = "Select a team size.";
    return errors;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg("");

    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const payload = {
      name: form.get("name"),
      workEmail: form.get("workEmail"),
      company: form.get("company"),
      teamSize: form.get("teamSize"),
      message: form.get("message"),
    };

    const errors = validate(payload);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setStatus("submitting");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error ?? "Something went wrong. Try again.");
        return;
      }

      setStatus("success");
      formEl.reset();
    } catch {
      setStatus("error");
      setErrorMsg("Network error — check your connection and try again.");
    }
  }

  return (
    <section
      id="contact"
      className="border-b border-line bg-[radial-gradient(circle_at_top_right,rgba(54,84,255,0.08),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(54,84,255,0.08),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0.96),rgba(239,246,255,0.84))]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20">
        <SectionHeading
          eyebrow="Contact Us"
          title="Let's talk about your team"
          description="Share a few details and a program lead will follow up within two business days with a proposed cohort plan."
          align="left"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">
          {/* Side panel — below form on mobile, left on desktop */}
          <div className="order-2 rounded-[2rem] border border-accent-blue/15 bg-[linear-gradient(180deg,rgba(54,84,255,0.08),rgba(255,255,255,0.98))] p-6 shadow-[0_18px_50px_-40px_rgba(16,20,46,0.25)] sm:p-8 lg:order-1">
            <p className="font-mono text-xs tracking-widest uppercase text-accent-blue">
              What to expect
            </p>
            <div className="mt-5 space-y-3">
              {trustPoints.map((point) => (
                <div
                  key={point.label}
                  className="flex items-center justify-between rounded-2xl border border-white/80 bg-white px-4 py-4 shadow-[0_10px_24px_-24px_rgba(16,20,46,0.3)]"
                >
                  <span className="font-mono text-2xl font-semibold tracking-tight text-ink">
                    {point.value}
                  </span>
                  <span className="text-sm uppercase tracking-[0.14em] text-slate-light">
                    {point.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-accent-blue/20 bg-[linear-gradient(135deg,rgba(54,84,255,0.1),rgba(255,255,255,0.98))] px-4 py-4 text-base leading-relaxed text-slate">
              Get expert guidance for your team&apos;s success — a real person
              reviews every enquiry before anyone reaches out.
            </div>

            <div className="mt-5 border-t border-accent-blue/10 pt-5">
              <a
                href="mailto:enterprise@accredian.com"
                className="flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent-blue"
              >
                <MailIcon />
                enterprise@accredian.com
              </a>
            </div>
          </div>

          {/* Form panel */}
          <div className="order-1 rounded-[2rem] border border-accent-blue/20 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(239,246,255,0.9))] p-6 shadow-[0_24px_72px_-48px_rgba(16,20,46,0.35)] sm:p-8 lg:order-2">
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <CheckIcon />
                <p className="mt-4 font-display text-xl font-semibold text-ink">
                  Thanks — we&apos;ve got it.
                </p>
                <p className="mt-2 max-w-sm text-base leading-relaxed text-slate">
                  A program lead will follow up at the email you provided
                  within two business days.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 text-sm font-medium text-accent-blue hover:text-accent-blue-dark"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    label="Full name"
                    name="name"
                    required
                    autoComplete="name"
                    icon={<PersonIcon />}
                    error={fieldErrors.name}
                  />
                  <Field
                    label="Work email"
                    name="workEmail"
                    type="email"
                    required
                    autoComplete="email"
                    icon={<MailIcon />}
                    error={fieldErrors.workEmail}
                  />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    label="Company"
                    name="company"
                    required
                    autoComplete="organization"
                    icon={<BuildingIcon />}
                    error={fieldErrors.company}
                  />
                  <div>
                    <label htmlFor="teamSize" className="mb-1.5 block text-sm font-medium text-ink">
                      Team size <span className="text-accent-blue">*</span>
                    </label>
                    <div className="relative">
                      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-light">
                        <UsersIcon />
                      </span>
                      <select
                        id="teamSize"
                        name="teamSize"
                        required
                        aria-invalid={Boolean(fieldErrors.teamSize)}
                        className={`w-full appearance-none rounded-2xl border bg-white py-3 pl-11 pr-4 text-base text-ink shadow-[0_1px_0_rgba(255,255,255,0.8)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-blue ${
                          fieldErrors.teamSize ? "border-red-400" : "border-accent-blue/15"
                        }`}
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Select a range
                        </option>
                        <option value="1-20">1–20</option>
                        <option value="21-100">21–100</option>
                        <option value="101-500">101–500</option>
                        <option value="500+">500+</option>
                      </select>
                    </div>
                    {fieldErrors.teamSize && (
                      <p className="mt-1.5 text-sm text-red-600">{fieldErrors.teamSize}</p>
                    )}
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink">
                    What are you hoping to solve?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full rounded-[1.25rem] border border-accent-blue/15 bg-white px-4 py-3 text-base text-ink shadow-[0_1px_0_rgba(255,255,255,0.8)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-blue"
                    placeholder="e.g. our senior engineers are strong on backend but new to ML systems"
                  />
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={status === "submitting"}
                    className="w-full sm:w-auto"
                  >
                    {status === "submitting" ? "Sending…" : "Request a program consult"}
                  </Button>

                  <p className="max-w-sm text-sm leading-relaxed text-slate">
                    You&apos;ll get a response from a human lead, not an automated funnel.
                  </p>
                </div>

                {status === "error" && (
                  <p className="text-sm text-red-600" role="alert">
                    {errorMsg}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  autoComplete,
  icon,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  icon?: ReactNode;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-ink">
        {label} {required && <span className="text-accent-blue">*</span>}
      </label>
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-light">
            {icon}
          </span>
        )}
        <input
          id={name}
          name={name}
          type={type}
          required={required}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          className={`w-full rounded-2xl border bg-white py-3 pr-4 text-base text-ink shadow-[0_1px_0_rgba(255,255,255,0.8)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-blue ${
            icon ? "pl-11" : "pl-4"
          } ${error ? "border-red-400" : "border-accent-blue/15"}`}
        />
      </div>
      {error && <p className="mt-1.5 text-sm text-red-600">{error}</p>}
    </div>
  );
}