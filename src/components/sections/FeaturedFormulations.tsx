"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Eye, Plus } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { EASE_EDITORIAL } from "@/components/motion";
import { useInquiryBag } from "@/components/providers/InquiryBagContext";
import {
  Badge,
  Eyebrow,
  Heading,
  ProductCardFrame,
  Text,
  VesselSilhouette,
} from "@/components/ui";
import { formatCardPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { CollectionLine, Product, ProductLine } from "@/types/product";

export interface FeaturedFormulationsProps {
  lines: readonly CollectionLine[];
  products: readonly Product[];
  activeLine: ProductLine | "ALL";
  onChangeLine: (line: ProductLine | "ALL") => void;
  onInspectProduct: (product: Product) => void;
}

export function FeaturedFormulations({
  lines,
  products,
  activeLine,
  onChangeLine,
  onInspectProduct,
}: FeaturedFormulationsProps) {
  const { addItem } = useInquiryBag();
  const filteredProducts =
    activeLine === "ALL"
      ? products
      : products.filter((product) => product.line === activeLine);

  const tabs: Array<{ id: ProductLine | "ALL"; label: string }> = [
    { id: "ALL", label: "All Flagship" },
    ...lines.map((line) => ({ id: line.id, label: line.name })),
  ];

  return (
    <Section id="formulations" tone="canvas" spacing="default">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <Eyebrow>Curated Formulations</Eyebrow>
            <Heading level="h2">
              Curated <em className="italic font-normal">essentials</em>
            </Heading>
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <Text size="sm" muted className="max-w-sm lg:text-right">
              Explore key actives, sizing, and routine pairings across our four
              signature RNW collections.
            </Text>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 border-b border-hairline-strong pb-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-crimson hover:text-crimson"
            >
              Open Full Catalogue
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
            </Link>
          </div>
        </div>

        {/* Hairline Filter Tabs with Framer Motion layoutId indicator */}
        <div
          role="tablist"
          aria-label="Filter formulations by RNW line"
          className="mt-10 flex gap-6 overflow-x-auto border-b border-hairline pb-px"
        >
          {tabs.map((tab) => {
            const isActive = activeLine === tab.id;
            const count =
              tab.id === "ALL"
                ? products.length
                : products.filter((p) => p.line === tab.id).length;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChangeLine(tab.id)}
                className={cn(
                  "relative flex shrink-0 items-baseline gap-2 pb-4 font-sans text-[11px] font-medium uppercase tracking-[0.15em] transition-colors cursor-pointer",
                  isActive ? "text-ink" : "text-ink-muted hover:text-ink"
                )}
              >
                <span>{tab.label}</span>
                <span className="tabular-specs text-[10px] text-ink-muted/80">
                  {count}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="activeLineTab"
                    transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                    className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-crimson"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Product Card Grid (GPU opacity/transform transition — zero layout thrash) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeLine}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
            className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8"
          >
            {filteredProducts.map((product) => (
              <div key={product.id} className="h-full">
                <ProductCardFrame
                  media={<VesselSilhouette product={product} />}
                  badge={
                    product.featured ? (
                      <Badge variant="outline" className="bg-surface/85">
                        Signature
                      </Badge>
                    ) : undefined
                  }
                  quickAction={
                    <div className="flex flex-col gap-1.5">
                      <button
                        type="button"
                        onClick={() => addItem({ product }, true)}
                        aria-label={`Add ${product.name} to inquiry selection`}
                        className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-hairline bg-surface text-ink transition-colors hover:border-crimson hover:bg-crimson hover:text-ivory cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product)}
                        aria-label={`Inspect ${product.name}`}
                        className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-hairline bg-surface text-ink transition-colors hover:border-ink hover:text-crimson cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" strokeWidth={1.65} />
                      </button>
                    </div>
                  }
                  eyebrow={product.line}
                  meta={product.size}
                  title={
                    <Link
                      href={`/products/${product.slug}`}
                      className="text-left transition-colors hover:text-crimson"
                    >
                      {product.name}
                    </Link>
                  }
                  subtitle={product.subtitle}
                  footerLeft={
                    <span className="text-[11px] text-ink-muted">
                      {formatCardPrice(product.price)}
                    </span>
                  }
                  footerRight={
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1 uppercase"
                    >
                      View
                      <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
                    </Link>
                  }
                />
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </Container>
    </Section>
  );
}
