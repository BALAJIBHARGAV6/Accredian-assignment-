type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow && (
        <div className={align === "center" ? "flex justify-center" : ""}>
          <span className="inline-flex items-center rounded-full border border-accent-blue/15 bg-accent-blue/8 px-3 py-1 font-mono text-[10px] tracking-[0.24em] uppercase text-accent-blue">
            {eyebrow}
          </span>
        </div>
      )}
      <h2 className="mt-4 font-display text-3xl sm:text-[2.35rem] font-semibold tracking-[-0.03em] text-ink">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-xl text-slate text-base sm:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
