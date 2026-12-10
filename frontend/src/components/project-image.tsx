import Image, { type ImageProps } from "next/image";

export interface ProjectImageSource {
  src: ImageProps["src"];
  alt: string;
}

interface ProjectImageProps {
  label: string;
  source?: ProjectImageSource;
  sizes: string;
  priority?: boolean;
  className?: string;
  fillContainer?: boolean;
  showPlaceholderLabel?: boolean;
}

export function ProjectImage({
  label,
  source,
  sizes,
  priority = false,
  className = "",
  fillContainer = false,
  showPlaceholderLabel = true,
}: ProjectImageProps) {
  return (
    <div
      className={`${fillContainer ? "absolute inset-0" : "relative aspect-3/2"} overflow-hidden ${className}`}
    >
      <Image
        src={source?.src ?? "/images/gallery-placeholder.svg"}
        alt={source?.alt ?? `Imagen placeholder para ${label}`}
        fill
        priority={priority}
        className="object-cover"
        sizes={sizes}
      />
      {!source && showPlaceholderLabel ? (
        <span className="absolute left-3 top-3 rounded-xs border border-chrome-border bg-surface-lowest/85 px-2 py-1 font-display text-[9px] font-semibold uppercase tracking-[0.12em] text-chrome-bright">
          Placeholder · reemplazar por foto real
        </span>
      ) : null}
    </div>
  );
}
