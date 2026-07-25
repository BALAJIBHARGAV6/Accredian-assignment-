import { credentials } from "@/lib/data";

export default function CredentialsStrip() {
  return (
    <section id="clients" className="border-b border-line bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(239,246,255,0.7))]">
      <div className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
        <div className="rounded-[2rem] border border-line bg-[radial-gradient(circle_at_top_left,rgba(54,84,255,0.08),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(54,84,255,0.06),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.98),rgba(239,246,255,0.86))] p-6 shadow-[0_24px_70px_-48px_rgba(16,20,46,0.35)] sm:p-8">
          <p className="inline-flex rounded-full border border-accent-blue/15 bg-accent-blue/8 px-3 py-1 font-mono text-[10px] tracking-[0.24em] uppercase text-accent-blue">
            Our Proven Partnerships
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.35rem]">
            Successful Collaborations With the Industry&apos;s Best
          </h2>
          <div className="mt-8 flex flex-wrap gap-3">
            {credentials.map((item, index) => (
              <article
                key={item.label}
                className={`rounded-full border px-4 py-3 text-sm shadow-[0_10px_24px_-22px_rgba(16,20,46,0.25)] ${
                  index % 3 === 0
                    ? "border-accent-blue/20 bg-[linear-gradient(135deg,rgba(54,84,255,0.1),rgba(255,255,255,0.98))] text-ink"
                    : index % 3 === 1
                      ? "border-accent-blue/20 bg-[linear-gradient(135deg,rgba(54,84,255,0.08),rgba(255,255,255,0.98))] text-ink"
                      : "border-accent-blue/20 bg-[linear-gradient(135deg,rgba(54,84,255,0.06),rgba(255,255,255,0.98))] text-ink"
                }`}
              >
                {item.value}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}