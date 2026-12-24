"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Eye, Plus, RotateCcw } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { EASE_EDITORIAL } from "@/components/motion";
import { useInquiryBag } from "@/components/providers/InquiryBagContext";
import {
  Badge,
  Button,
  Caption,
  Eyebrow,
  FormulationDrawer,
  Heading,
  Text,
  VesselSilhouette,
} from "@/components/ui";
import { SKIN_CONCERNS } from "@/data/categories";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

export interface RoutineBuilderProps {
  products: readonly Product[];
}

const SKIN_TYPES = [
  "All",
  "Combination",
  "Oily",
  "Sensitive",
  "Dry",
] as const;

type SkinTypeOption = (typeof SKIN_TYPES)[number];

interface RoutineStepSpec {
  stepNumber: string;
  label: string;
  subtitle: string;
  match: (product: Product) => boolean;
}

const ROUTINE_SLOTS: readonly RoutineStepSpec[] = [
  {
    stepNumber: "01",
    label: "Cleanse",
    subtitle: "Gentle purification without lipid stripping",
    match: (p) => p.category === "cleansers",
  },
  {
    stepNumber: "02",
    label: "Concentrate / Serum",
    subtitle: "Targeted active treatment aligned to your primary focus",
    match: (p) => p.category === "concentrates-and-serums",
  },
  {
    stepNumber: "03",
    label: "Cream / Moisturizer",
    subtitle: "Seal hydration and reinforce everyday barrier comfort",
    match: (p) =>
      p.category === "creams-and-moisturizers" ||
      p.category === "emulsions-and-lotions",
  },
];

function scoreProduct(
  product: Product,
  skinType: SkinTypeOption,
  concernId: string
): number {
  let score = 0;
  if (product.concerns?.includes(concernId)) score += 4;
  if (skinType === "All") {
    if (product.featured) score += 2;
  } else if (
    product.skinTypes?.some((t) =>
      t.toLowerCase().includes(skinType.toLowerCase())
    )
  ) {
    score += 3;
  } else if (
    product.skinTypes?.some((t) => t.toLowerCase().includes("all"))
  ) {
    score += 1;
  }
  if (product.featured) score += 1;
  if (product.verificationStatus !== "partial") score += 1;
  return score;
}

export function RoutineBuilder({ products }: RoutineBuilderProps) {
  const { addMultiple } = useInquiryBag();
  const [skinType, setSkinType] = useState<SkinTypeOption>("All");
  const [concernId, setConcernId] = useState<string>(SKIN_CONCERNS[0].id);
  const [drawerProduct, setDrawerProduct] = useState<Product | null>(null);

  const recommended = useMemo(() => {
    return ROUTINE_SLOTS.map((slot) => {
      const candidates = products
        .filter(slot.match)
        .map((product) => ({
          product,
          score: scoreProduct(product, skinType, concernId),
        }))
        .sort((a, b) => b.score - a.score);

      return {
        slot,
        product: candidates[0]?.product ?? null,
      };
    }).filter(
      (entry): entry is { slot: RoutineStepSpec; product: Product } =>
        entry.product !== null
    );
  }, [products, skinType, concernId]);

  const activeConcern = SKIN_CONCERNS.find((c) => c.id === concernId);

  function handleAddRoutine() {
    addMultiple(
      recommended.map(({ product }) => ({ product, quantity: 1 })),
      true
    );
  }

  function handleReset() {
    setSkinType("All");
    setConcernId(SKIN_CONCERNS[0].id);
  }

  return (
    <>
      {/* Editorial Hero */}
      <Section tone="canvas" spacing="compact" className="border-b border-hairline">
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
          >
            <Link href="/" className="transition-colors hover:text-ink">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">Routine Builder</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <Eyebrow tone="crimson">RED1 · Interactive Regimen</Eyebrow>
            <Heading level="display">
              Build a calm,{" "}
              <em className="italic font-normal">three-step</em> RNW routine.
            </Heading>
            <Text size="lead" muted className="max-w-2xl">
              Select your skin type and primary focus to assemble a paired
              Cleanser, Concentrate, and Moisturizer sequence drawn from RNW
              Cosmetics&apos; signature collections.
            </Text>
          </div>
        </Container>
      </Section>

      {/* Interactive Controls */}
      <Section tone="surface" spacing="compact" className="border-b border-hairline">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Skin Type Selector */}
            <div className="space-y-3 lg:col-span-5">
              <Caption className="block text-ink-muted">
                Step A · Select Skin Type
              </Caption>
              <div className="flex flex-wrap gap-2">
                {SKIN_TYPES.map((type) => {
                  const active = skinType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSkinType(type)}
                      className={cn(
                        "rounded-[2px] border px-4 py-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer",
                        active
                          ? "border-obsidian bg-obsidian text-ivory"
                          : "border-hairline-strong bg-canvas text-ink-secondary hover:border-ink hover:text-ink"
                      )}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary Concern Selector */}
            <div className="space-y-3 lg:col-span-7">
              <Caption className="block text-ink-muted">
                Step B · Select Primary Concern
              </Caption>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {SKIN_CONCERNS.map((concern) => {
                  const active = concernId === concern.id;
                  return (
                    <button
                      key={concern.id}
                      type="button"
                      onClick={() => setConcernId(concern.id)}
                      className={cn(
                        "flex flex-col items-start rounded-[2px] border p-3.5 text-left transition-colors cursor-pointer",
                        active
                          ? "border-crimson bg-crimson-soft/45 text-ink"
                          : "border-hairline bg-canvas text-ink-secondary hover:border-ink"
                      )}
                    >
                      <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-ink">
                        {concern.label}
                      </span>
                      <span className="mt-1 text-[12px] leading-snug text-ink-secondary">
                        {concern.summary}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Recommended Routine */}
      <Section tone="canvas" spacing="default">
        <Container>
          <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
            <div className="space-y-2">
              <Eyebrow>
                Recommended Sequence · {skinType} Skin ·{" "}
                {activeConcern?.label}
              </Eyebrow>
              <Heading level="h2">
                Your curated{" "}
                <em className="italic font-normal">3-step pairing</em>
              </Heading>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button variant="crimson" size="md" onClick={handleAddRoutine}>
                <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                Add Routine to Inquiry Bag
              </Button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex h-11 items-center gap-1.5 px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-ink cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" strokeWidth={1.75} />
                Reset
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${skinType}-${concernId}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
              className="mt-10 grid gap-8 lg:grid-cols-3"
            >
              {recommended.map(({ slot, product }) => (
                <article
                  key={`${slot.stepNumber}-${product.id}`}
                  className="flex h-full flex-col rounded-[2px] border border-hairline bg-surface p-5"
                >
                  <div className="flex items-center justify-between border-b border-hairline pb-3.5">
                    <div className="flex items-baseline gap-2.5">
                      <span className="tabular-specs text-[11px] font-medium text-crimson">
                        {slot.stepNumber}
                      </span>
                      <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                        {slot.label}
                      </span>
                    </div>
                    <Badge variant="outline">{product.size}</Badge>
                  </div>

                  <div className="relative mt-5 aspect-[4/4] w-full overflow-hidden rounded-[2px] border border-hairline">
                    <VesselSilhouette product={product} />
                  </div>

                  <div className="mt-5 flex flex-1 flex-col">
                    <Caption>{product.line}</Caption>
                    <h3 className="mt-1.5 font-display text-[24px] font-normal leading-tight text-ink">
                      <Link
                        href={`/products/${product.slug}`}
                        className="transition-colors hover:text-crimson"
                      >
                        {product.name}
                      </Link>
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-ink-secondary">
                      {product.subtitle}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {product.ingredients.keyActives.slice(0, 3).map((act) => (
                        <span
                          key={act.name}
                          className="rounded-[2px] bg-surface-muted px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-secondary"
                        >
                          {act.name}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-5">
                      <div className="flex items-center justify-between border-t border-hairline pt-4">
                        <button
                          type="button"
                          onClick={() => setDrawerProduct(product)}
                          className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-secondary transition-colors hover:text-ink cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
                          Quick Sheet
                        </button>
                        <Link
                          href={`/products/${product.slug}`}
                          className="inline-flex items-center gap-1 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:text-crimson"
                        >
                          Details
                          <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>

          <p className="mt-12 border-t border-hairline pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            Always patch-test new formulations prior to regular use.
          </p>
        </Container>
      </Section>

      <FormulationDrawer
        product={drawerProduct}
        onClose={() => setDrawerProduct(null)}
      />
    </>
  );
}

