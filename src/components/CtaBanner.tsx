import Button from "./ui/Button";

export default function CtaBanner() {
  return (
    <section className="border-b border-line bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(239,246,255,0.84))]">
      <div className="mx-auto px-6 py-8 sm:py-10">
        <div className="relative overflow-hidden rounded-[2rem] border border-accent-blue/20 bg-[radial-gradient(circle_at_top_right,rgba(54,84,255,0.2),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(54,84,255,0.12),transparent_28%),linear-gradient(135deg,rgba(255,255,255,0.98),rgba(231,241,255,0.96))] px-6 py-10 sm:px-8 sm:py-12">
          <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(54,84,255,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(54,84,255,0.16)_1px,transparent_1px)] [background-size:42px_42px]" />
          <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-accent-blue">
                Signature consult
              </p>
              <h2 className="mt-4 font-display text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.25rem]">
                Ready to see a cohort plan for your team?
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate">
                We’ll map your current capability, target roles, and delivery constraints into a rollout that feels like part of your operating system.
              </p>
            </div>
            <Button href="#contact" variant="primary">
              Request a program consult
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
