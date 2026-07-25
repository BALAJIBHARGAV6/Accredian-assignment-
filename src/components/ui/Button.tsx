import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

const variants: Record<string, string> = {
  primary:
    "bg-accent-blue text-white shadow-[0_18px_30px_-18px_rgba(54,84,255,0.75)] hover:bg-accent-blue-dark hover:shadow-[0_22px_36px_-20px_rgba(54,84,255,0.9)]",
  secondary:
    "bg-ink text-white shadow-[0_18px_30px_-20px_rgba(16,20,46,0.45)] hover:bg-ink/90",
  ghost:
    "bg-transparent text-ink border border-line hover:border-ink hover:bg-white/60",
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  type = "button",
  onClick,
  disabled,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-[0.01em] transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed";
  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
