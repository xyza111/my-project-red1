import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionTone = "canvas" | "surface" | "muted" | "obsidian";
type SectionSpacing = "none" | "compact" | "default" | "spacious";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  tone?: SectionTone;
  spacing?: SectionSpacing;
}

const toneClasses: Record<SectionTone, string> = {
  canvas: "bg-canvas text-ink",
  surface: "bg-surface text-ink",
  muted: "bg-surface-muted text-ink",
  obsidian: "bg-obsidian text-ivory",
};

const spacingClasses: Record<SectionSpacing, string> = {
  none: "py-0",
  compact: "py-12 md:py-16",
  default: "py-20 md:py-28",
  spacious: "py-28 md:py-36",
};

export function Section({
  children,
  tone = "canvas",
  spacing = "default",
  className,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(toneClasses[tone], spacingClasses[spacing], className)}
      {...props}
    >
      {children}
    </section>
  );
}
