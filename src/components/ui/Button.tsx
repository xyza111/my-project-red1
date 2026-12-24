import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "crimson" | "ghost" | "inverse";
type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-ink text-ivory border border-ink hover:bg-obsidian/88 active:bg-obsidian",
  secondary:
    "bg-transparent text-ink border border-hairline-strong hover:border-ink hover:bg-surface/60",
  crimson:
    "bg-crimson text-ivory border border-crimson hover:bg-crimson-hover hover:border-crimson-hover",
  ghost:
    "bg-transparent text-ink border border-transparent hover:bg-surface-muted/80",
  inverse:
    "bg-ivory text-ink border border-ivory hover:bg-surface-muted",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[11px] tracking-[0.14em]",
  md: "h-11 px-6 text-[11px] tracking-[0.16em]",
  lg: "h-13 px-8 text-[12px] tracking-[0.16em]",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-[2px] font-sans font-medium uppercase whitespace-nowrap transition-colors duration-200 ease-out cursor-pointer disabled:pointer-events-none disabled:opacity-45",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
