import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

export interface HeaderShellProps {
  /** Left-side primary navigation slot (desktop). */
  leftSlot?: ReactNode;
  /** Center brand signature slot on desktop, left-aligned on mobile. */
  brandSlot: ReactNode;
  /** Right-side utility controls (search, account, bag, menu toggle). */
  rightSlot?: ReactNode;
  sticky?: boolean;
  className?: string;
}

/**
 * Sticky minimal alabaster header shell.
 * Relies on a crisp 1px bottom hairline rather than heavy blur glassmorphism.
 */
export function HeaderShell({
  leftSlot,
  brandSlot,
  rightSlot,
  sticky = false,
  className,
}: HeaderShellProps) {
  return (
    <header
      className={cn(
        "w-full border-b border-hairline bg-canvas/95 transition-colors",
        sticky && "sticky top-0 z-40",
        className
      )}
    >
      <Container className="grid h-[72px] grid-cols-[1fr_auto] items-center gap-4 lg:h-20 lg:grid-cols-[1fr_auto_1fr]">
        <div className="hidden items-center gap-7 lg:flex">{leftSlot}</div>
        <div className="flex items-center justify-start lg:justify-center">
          {brandSlot}
        </div>
        <div className="flex items-center justify-end gap-3">{rightSlot}</div>
      </Container>
    </header>
  );
}
