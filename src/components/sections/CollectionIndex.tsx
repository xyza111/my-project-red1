"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion";
import { Caption, Eyebrow, Heading, Text } from "@/components/ui";
import { getLineProductCount } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import type { CollectionLine, ProductLine } from "@/types/product";

export interface CollectionIndexProps {
  lines: readonly CollectionLine[];
  activeLine: ProductLine | "ALL";
  onSelectLine: (line: ProductLine) => void;
}

const ACCENT_DOT: Record<CollectionLine["accentToken"], string> = {
  crimson: "bg-crimson",
  sage: "bg-sage",
  slate: "bg-slate",
  ochre: "bg-ochre",
  rose: "bg-rose",
};

const ACCENT_BG: Record<CollectionLine["accentToken"], string> = {
  crimson: "hover:bg-crimson-soft/35",
  sage: "hover:bg-sage-soft/45",
  slate: "hover:bg-slate-soft/45",
  ochre: "hover:bg-ochre-soft/55",
  rose: "hover:bg-rose-soft/45",
};

export function CollectionIndex({
  lines,
  activeLine,
  onSelectLine,
}: CollectionIndexProps) {
  function handleClick(lineId: ProductLine) {
    onSelectLine(lineId);
    const target = document.getElementById("formulations");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <Section id="collections" tone="surface" spacing="default" className="border-b border-hairline">
      <Container>
        <Reveal className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
          <div className="space-y-3">
            <Eyebrow>Curated Flagship Ecosystem</Eyebrow>
            <Heading level="h2">
              Four core <em className="italic font-normal">DER.</em> collections
            </Heading>
          </div>
          <Text size="sm" muted className="max-w-sm">
            Four focused RNW derm-cosmetic lines covering daily cleansing,
            hydration, targeted actives, and barrier care.
          </Text>
        </Reveal>

        <div className="divide-y divide-hairline">
          {lines.map((line, idx) => {
            const count = getLineProductCount(line.id);
            const isSelected = activeLine === line.id;

            return (
              <Reveal key={line.id} delay={idx * 0.05}>
                <button
                  type="button"
                  onClick={() => handleClick(line.id)}
                  className={cn(
                    "group grid w-full grid-cols-1 gap-4 py-8 text-left transition-colors duration-300 md:grid-cols-12 md:items-center md:gap-8 md:px-4 cursor-pointer",
                    ACCENT_BG[line.accentToken],
                    isSelected && "bg-surface-muted/70"
                  )}
                >
                  {/* Index + Dot */}
                  <div className="flex items-center gap-3 md:col-span-2">
                    <span
                      aria-hidden="true"
                      className={cn("h-2 w-2 rounded-full", ACCENT_DOT[line.accentToken])}
                    />
                    <Caption tone="ink">0{idx + 1}</Caption>
                  </div>

                  {/* Line Name */}
                  <div className="md:col-span-4">
                    <h3 className="font-display text-[28px] font-normal leading-[1.1] tracking-[-0.015em] text-ink transition-colors group-hover:text-crimson sm:text-[32px]">
                      {line.name}
                    </h3>
                    <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                      {line.focus}
                    </p>
                  </div>

                  {/* Summary */}
                  <p className="text-[14px] leading-[1.65] text-ink-secondary md:col-span-4">
                    {line.summary}
                  </p>

                  {/* Count + Actions */}
                  <div className="flex items-center justify-between gap-4 md:col-span-2 md:flex-col md:items-end md:gap-2">
                    <Caption>
                      {count} {count === 1 ? "Formula" : "Formulas"}
                    </Caption>
                    <Link
                      href={`/collections/${line.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:text-crimson"
                    >
                      Explore Line
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.75}
                      />
                    </Link>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
