"use client";

import { useState } from "react";
import {
  ProjectImage,
  type ProjectImageSource,
} from "@/components/project-image";

interface BeforeAfterSliderProps {
  label: string;
  before?: ProjectImageSource;
  after?: ProjectImageSource;
}

export function BeforeAfterSlider({
  label,
  before,
  after,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative aspect-3/2 overflow-hidden rounded-sm focus-within:ring-2 focus-within:ring-cyan-refraction focus-within:ring-offset-2 focus-within:ring-offset-obsidian-base">
      <ProjectImage
        label={`${label}, antes`}
        source={before}
        sizes="(max-width: 1024px) 100vw, 33vw"
        fillContainer
        showPlaceholderLabel={false}
      />

      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        aria-hidden="true"
      >
        <ProjectImage
          label={`${label}, después`}
          source={after}
          sizes="(max-width: 1024px) 100vw, 33vw"
          fillContainer
          showPlaceholderLabel={false}
        />
        <div className="absolute inset-0 bg-cyan-refraction/8" />
      </div>

      <span className="absolute left-3 top-3 rounded-xs border border-chrome-border bg-surface-lowest/85 px-2 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.12em] text-chrome-bright">
        Antes
      </span>
      <span className="absolute right-3 top-3 rounded-xs border border-cyan-refraction/30 bg-surface-lowest/85 px-2 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.12em] text-cyan-refraction">
        Después
      </span>

      <div
        className="pointer-events-none absolute inset-y-0 w-px bg-chrome-bright shadow-[0_0_12px_rgba(56,189,248,0.5)]"
        style={{ left: `${position}%` }}
        aria-hidden="true"
      >
        <span className="absolute left-1/2 top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-chrome-bright bg-sapphire-vibrant shadow-[0_0_16px_rgba(56,189,248,0.4)]" />
      </div>

      <input
        type="range"
        min="0"
        max="100"
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        className="before-after-range absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        aria-label={`Comparar antes y después de ${label}`}
        aria-valuetext={`${position}% de vista anterior`}
      />
    </div>
  );
}
