import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

export interface FooterShellProps {
  /** Brand mark and concise statement column. */
  brandColumn: ReactNode;
  /** Structured navigation columns grid. */
  columns: ReactNode;
  /** Bottom legal, attribution, and locale bar. */
  bottomBar: ReactNode;
  className?: string;
}

/**
 * Full-bleed obsidian architectural footer shell.
 */
export function FooterShell({
  brandColumn,
  columns,
  bottomBar,
  className,
}: FooterShellProps) {
  return (
    <footer className={cn("bg-obsidian text-ivory", className)}>
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">{brandColumn}</div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {columns}
          </div>
        </div>

        <div className="mt-14 border-t border-ivory/15 pt-8">{bottomBar}</div>
      </Container>
    </footer>
  );
}
