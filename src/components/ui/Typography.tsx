import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type HeadingLevel = "display" | "h1" | "h2" | "h3" | "h4";
type HeadingTag = "h1" | "h2" | "h3" | "h4" | "p";

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
  level?: HeadingLevel;
  as?: HeadingTag;
}

const headingClasses: Record<HeadingLevel, string> = {
  display:
    "font-display text-[clamp(2.75rem,6vw,5.25rem)] font-light leading-[1.04] tracking-[-0.025em]",
  h1: "font-display text-[clamp(2.25rem,4.5vw,4rem)] font-light leading-[1.08] tracking-[-0.02em]",
  h2: "font-display text-[clamp(1.85rem,3vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.015em]",
  h3: "font-display text-[clamp(1.35rem,1.8vw,1.75rem)] font-normal leading-[1.2] tracking-[-0.01em]",
  h4: "font-sans text-[14px] font-semibold uppercase leading-[1.4] tracking-[0.1em]",
};

const defaultTag: Record<HeadingLevel, HeadingTag> = {
  display: "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
};

export function Heading({
  children,
  level = "h2",
  as,
  className,
  ...props
}: HeadingProps) {
  const Tag = as ?? defaultTag[level];

  return (
    <Tag className={cn(headingClasses[level], className)} {...props}>
      {children}
    </Tag>
  );
}

type TextSize = "lead" | "body" | "sm";

export interface TextProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode;
  size?: TextSize;
  muted?: boolean;
}

const textClasses: Record<TextSize, string> = {
  lead: "text-[clamp(1rem,1.25vw,1.125rem)] leading-[1.65]",
  body: "text-[15px] leading-[1.7]",
  sm: "text-[13px] leading-[1.6] tracking-[0.005em]",
};

export function Text({
  children,
  size = "body",
  muted = false,
  className,
  ...props
}: TextProps) {
  return (
    <p
      className={cn(
        "font-sans",
        textClasses[size],
        muted ? "text-ink-secondary" : "text-ink",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}

export interface EyebrowProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode;
  tone?: "muted" | "crimson" | "ivory";
}

export function Eyebrow({
  children,
  tone = "muted",
  className,
  ...props
}: EyebrowProps) {
  const toneClass =
    tone === "crimson"
      ? "text-crimson"
      : tone === "ivory"
        ? "text-ivory/65"
        : "text-ink-muted";

  return (
    <p
      className={cn(
        "font-mono text-[11px] font-normal uppercase leading-[1.2] tracking-[0.2em]",
        toneClass,
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}

export interface CaptionProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  tone?: "muted" | "ink" | "ivory";
}

export function Caption({
  children,
  tone = "muted",
  className,
  ...props
}: CaptionProps) {
  const toneClass =
    tone === "ink"
      ? "text-ink"
      : tone === "ivory"
        ? "text-ivory/60"
        : "text-ink-muted";

  return (
    <span
      className={cn(
        "font-mono text-[10px] font-normal uppercase leading-[1.35] tracking-[0.14em] tabular-nums",
        toneClass,
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
