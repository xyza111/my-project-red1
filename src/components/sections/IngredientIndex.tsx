"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Eye, Search, X } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { EASE_EDITORIAL } from "@/components/motion";
import {
  Badge,
  Caption,
  Eyebrow,
  FormulationDrawer,
  Heading,
  Text,
} from "@/components/ui";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

export interface IngredientIndexProps {
  products: readonly Product[];
}

interface IndexedIngredient {
  name: string;
  role: string;
  products: Product[];
}

export function IngredientIndex({ products }: IngredientIndexProps) {
  const [query, setQuery] = useState("");
  const [drawerProduct, setDrawerProduct] = useState<Product | null>(null);

  // Derive index directly from verified catalog actives — zero unverified entries
  const index = useMemo<IndexedIngredient[]>(() => {
    const map = new Map<string, IndexedIngredient>();

    for (const product of products) {
      for (const active of product.ingredients.keyActives) {
        const key = active.name.toLowerCase();
        const existing = map.get(key);
        if (existing) {
          if (!existing.products.some((p) => p.id === product.id)) {
            existing.products.push(product);
          }
        } else {
          map.set(key, {
            name: active.name,
            role: active.role,
            products: [product],
          });
        }
      }
    }

    return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
  }, [products]);

  const [selectedName, setSelectedName] = useState<string>(
    index.find((item) => item.name.toLowerCase().includes("ceramide"))?.name ??
      index[0]?.name ??
      ""
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index;
    return index.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q)
    );
  }, [index, query]);

  const activeEntry =
    index.find((item) => item.name === selectedName) ?? filtered[0] ?? null;

  return (
    <Section
      id="ingredients"
      tone="surface"
      spacing="default"
      className="border-t border-hairline"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
          <div className="space-y-3">
            <Eyebrow>Verified Active Index</Eyebrow>
            <Heading level="h2">
              Ingredient{" "}
              <em className="italic font-normal">transparency</em> directory
            </Heading>
          </div>

          <div className="relative w-full md:max-w-xs">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
              strokeWidth={1.5}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter actives (e.g. ectoin, panthenol)"
              aria-label="Filter active ingredients"
              className="h-11 w-full rounded-[2px] border border-hairline-strong bg-canvas pr-9 pl-10 text-[13px] text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear ingredient filter"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-ink-muted hover:text-ink cursor-pointer"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            )}
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Active Pills / List */}
          <div className="lg:col-span-5">
            <Caption className="block text-ink-muted">
              Showing {filtered.length} of {index.length} active ingredients
            </Caption>
            {filtered.length === 0 ? (
              <p className="mt-4 text-[13px] text-ink-secondary">
                No verified active matches &ldquo;{query}&rdquo;.
              </p>
            ) : (
              <div className="mt-4 flex flex-wrap gap-2">
                {filtered.map((item) => {
                  const active = activeEntry?.name === item.name;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setSelectedName(item.name)}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-[2px] border px-3 py-2 text-[12px] transition-colors cursor-pointer",
                        active
                          ? "border-obsidian bg-obsidian text-ivory"
                          : "border-hairline bg-canvas text-ink-secondary hover:border-ink hover:text-ink"
                      )}
                    >
                      <span>{item.name}</span>
                      <span
                        className={cn(
                          "tabular-specs text-[10px]",
                          active ? "text-ivory/65" : "text-ink-muted"
                        )}
                      >
                        {item.products.length}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Selected Active Detail Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {activeEntry && (
                <motion.div
                  key={activeEntry.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="rounded-[2px] border border-hairline bg-canvas p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Eyebrow tone="crimson">Documented Function</Eyebrow>
                    <Badge variant="outline">
                      {activeEntry.products.length}{" "}
                      {activeEntry.products.length === 1
                        ? "Formulation"
                        : "Formulations"}
                    </Badge>
                  </div>

                  <Heading level="h2" className="mt-3">
                    {activeEntry.name}
                  </Heading>
                  <Text size="body" muted className="mt-2">
                    {activeEntry.role}
                  </Text>

                  <div className="mt-7 border-t border-hairline pt-6">
                    <Caption className="block text-ink-muted">
                      Featured In
                    </Caption>
                    <ul className="mt-3 divide-y divide-hairline">
                      {activeEntry.products.map((product) => (
                        <li
                          key={product.id}
                          className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                        >
                          <div>
                            <Caption>{product.line}</Caption>
                            <Link
                              href={`/products/${product.slug}`}
                              className="mt-0.5 block font-display text-[21px] font-normal text-ink transition-colors hover:text-crimson"
                            >
                              {product.name}
                            </Link>
                          </div>

                          <div className="flex items-center gap-4">
                            <button
                              type="button"
                              onClick={() => setDrawerProduct(product)}
                              className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-secondary hover:text-ink cursor-pointer"
                            >
                              <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
                              Quick View
                            </button>
                            <Link
                              href={`/products/${product.slug}`}
                              className="inline-flex items-center gap-1 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-ink hover:text-crimson"
                            >
                              Open
                              <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
                            </Link>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Container>

      <FormulationDrawer
        product={drawerProduct}
        onClose={() => setDrawerProduct(null)}
      />
    </Section>
  );
}

