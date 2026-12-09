import type { ReactNode } from "react";

interface StatusBadgeProps {
  children: ReactNode;
  className?: string;
}

export function StatusBadge({ children, className = "" }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-xs border border-cyan-refraction/20 bg-cyan-refraction/5 px-3 py-2 font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-refraction ${className}`}
    >
      <span className="size-1 rotate-45 bg-cyan-refraction" aria-hidden="true" />
      {children}
    </span>
  );
}
