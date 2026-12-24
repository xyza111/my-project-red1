"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { EASE_EDITORIAL } from "@/components/motion";
import { Badge, Caption, Eyebrow, Heading, Text } from "@/components/ui";
import { ROUTINE_CATEGORIES, SKIN_CONCERNS } from "@/data/categories";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

export interface RoutineDiscoveryProps {
  products: readonly Product[];
  onInspectProduct: (product: Product) => void;
}

type DiscoveryMode = "routine" | "concern";

export function RoutineDiscovery({
  products,
  onInspectProduct,
}: RoutineDiscoveryProps) {
  const [mode, setMode] = useState<DiscoveryMode>("routine");
  const [selectedStep, setSelectedStep] = useState<string>(ROUTINE_CATEGORIES[0].id);
  const [selectedConcern, setSelectedConcern] = useState<string>(SKIN_CONCERNS[0].id);

  const matchingProducts =
    mode === "routine"
      ? products.filter((product) => {
          if (selectedStep === "creams-and-moisturizers") {
            return (
              product.category === "creams-and-moisturizers" ||
              product.category === "emulsions-and-lotions"
            );
          }
          if (selectedStep === "toners-and-pads") {
            return (
              product.category === "toners-and-pads" ||
              product.category === "mists" ||
              product.category === "masks-and-packs"
            );
          }
          return product.category === selectedStep;
        })
      : products.filter((product) => product.concerns?.includes(selectedConcern));

  return (
    <Section
      id="routine"
      tone="surface"
      spacing="default"
      className="border-t border-hairline"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
          <div className="space-y-3">
            <Eyebrow>Structured Navigation</Eyebrow>
            <Heading level="h2">
              Build by <em className="italic font-normal">step</em> or skin focus
            </Heading>
          </div>

          {/* Mode Toggle */}
          <div className="inline-flex rounded-[2px] border border-hairline bg-canvas p-1">
            {(
              [
                { id: "routine", label: "Routine Step" },
                { id: "concern", label: "Skin Focus" },
              ] as const
            ).map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setMode(option.id)}
                className={cn(
                  "rounded-[2px] px-4 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer",
                  mode === option.id
                    ? "bg-obsidian text-ivory"
                    : "text-ink-secondary hover:text-ink"
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Selector Rail */}
          <div className="divide-y divide-hairline lg:col-span-5">
            {mode === "routine"
              ? ROUTINE_CATEGORIES.map((step) => {
                  const active = selectedStep === step.id;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setSelectedStep(step.id)}
                      className={cn(
                        "flex w-full items-start gap-5 py-5 text-left transition-colors cursor-pointer",
                        active ? "text-ink" : "text-ink-muted hover:text-ink"
                      )}
                    >
                      <span
                        className={cn(
                          "tabular-specs mt-1 text-[11px]",
                          active ? "text-crimson" : "text-ink-muted"
                        )}
                      >
                        {step.stepNumber}
                      </span>
                      <div className="space-y-1">
                        <p className="font-display text-2xl font-normal leading-tight">
                          {step.label}
                        </p>
                        <p className="text-[13px] leading-relaxed text-ink-secondary">
                          {step.description}
                        </p>
                      </div>
                    </button>
                  );
                })
              : SKIN_CONCERNS.map((concern, idx) => {
                  const active = selectedConcern === concern.id;
                  return (
                    <button
                      key={concern.id}
                      type="button"
                      onClick={() => setSelectedConcern(concern.id)}
                      className={cn(
                        "flex w-full items-start gap-5 py-5 text-left transition-colors cursor-pointer",
                        active ? "text-ink" : "text-ink-muted hover:text-ink"
                      )}
                    >
                      <span
                        className={cn(
                          "tabular-specs mt-1 text-[11px]",
                          active ? "text-crimson" : "text-ink-muted"
                        )}
                      >
                        0{idx + 1}
                      </span>
                      <div className="space-y-1">
                        <p className="font-display text-2xl font-normal leading-tight">
                          {concern.label}
                        </p>
                        <p className="text-[13px] leading-relaxed text-ink-secondary">
                          {concern.summary}
                        </p>
                      </div>
                    </button>
                  );
                })}
          </div>

          {/* Matching Verified Products List */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center justify-between">
              <Caption>
                Matching Formulations · {matchingProducts.length}
              </Caption>
              <Caption>Click to inspect</Caption>
            </div>

            <AnimatePresence mode="wait">
              <motion.ul
                key={`${mode}-${mode === "routine" ? selectedStep : selectedConcern}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                className="divide-y divide-hairline border-y border-hairline"
              >
                {matchingProducts.map((product) => (
                  <li key={product.id}>
                    <button
                      type="button"
                      onClick={() => onInspectProduct(product)}
                      className="group flex w-full flex-col justify-between gap-3 py-5 text-left transition-colors hover:bg-canvas/80 sm:flex-row sm:items-center sm:px-3 cursor-pointer"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-display text-[21px] font-normal text-ink transition-colors group-hover:text-crimson">
                            {product.name}
                          </span>
                          <Badge variant="outline">{product.size}</Badge>
                        </div>
                        <Text size="sm" muted className="max-w-lg">
                          {product.ingredients.keyActives
                            .slice(0, 3)
                            .map((a) => a.name)
                            .join(" · ")}
                        </Text>
                      </div>

                      <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted transition-colors group-hover:text-crimson">
                        {product.line}
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </span>
                    </button>
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </Section>
  );
}
