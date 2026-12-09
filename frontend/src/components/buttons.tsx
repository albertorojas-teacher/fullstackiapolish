import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary" | "tertiary";
  className?: string;
}

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-sm text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-refraction focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

export function ButtonLink({
  children,
  href,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const variantStyles = {
    primary:
      "min-h-12 bg-gradient-to-r from-sapphire-vibrant to-primary-container px-6 text-white border-t border-white/40 shadow-[0_0_24px_rgba(56,189,248,0.16)] hover:shadow-[0_0_32px_rgba(56,189,248,0.38)]",
    secondary:
      "min-h-12 border border-chrome-border bg-transparent px-6 text-chrome-bright hover:border-cyan-refraction/70 hover:bg-cyan-refraction/5",
    tertiary:
      "min-h-10 px-1 text-on-surface-variant hover:text-chrome-bright",
  };

  return (
    <a
      href={href}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
