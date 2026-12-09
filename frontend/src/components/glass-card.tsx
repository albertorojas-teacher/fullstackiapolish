import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export function GlassCard({ children, className = "" }: GlassCardProps) {
  return (
    <div
      className={`rounded-lg border border-chrome-border bg-surface-glass p-6 backdrop-blur-[16px] ${className}`}
    >
      {children}
    </div>
  );
}
