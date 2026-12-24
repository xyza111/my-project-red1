import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "neutral" | "outline" | "crimson" | "obsidian";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  neutral: "bg-surface-muted text-ink-secondary border border-transparent",
  outline: "bg-transparent text-ink-secondary border border-hairline",
  crimson: "bg-crimson-soft text-crimson border border-crimson/20",
  obsidian: "bg-obsidian text-ivory border border-obsidian",
};

export function Badge({
  children,
  variant = "outline",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] leading-none whitespace-nowrap",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
