"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Eye, Plus, Search, SlidersHorizontal, X } from "lucide-react";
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
  ProductCardFrame,
  Text,
  VesselSilhouette,
} from "@/components/ui";
import { ROUTINE_CATEGORIES, SKIN_CONCERNS } from "@/data/categories";
import { formatCardPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type {
  CollectionLine,
  Product,
  ProductCategory,
  ProductLine,
} from "@/types/product";

export interface CatalogExplorerProps {
  lines: readonly CollectionLine[];
  products: readonly Product[];
}

type SortKey = "featured" | "name-asc" | "line";

function matchesCategoryFilter(product: Product, filter: ProductCategory | "ALL"): boolean {
  if (filter === "ALL") return true;
  if (filter === "creams-and-moisturizers") {
    return (
      product.category === "creams-and-moisturizers" ||
      product.category === "emulsions-and-lotions"
    );
  }
  if (filter === "toners-and-pads") {
    return (
      product.category === "toners-and-pads" ||
      product.category === "mists" ||
      product.category === "masks-and-packs"
    );
  }
  return product.category === filter;
}

export function CatalogExplorer({ lines, products }: CatalogExplorerProps) {
  const { addItem } = useInquiryBag();
  const [query, setQuery] = useState("");
  const [activeLine, setActiveLine] = useState<ProductLine | "ALL">("ALL");
  const [activeCategory, setActiveCategory] = useState<ProductCategory | "ALL">("ALL");
  const [activeConcern, setActiveConcern] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<SortKey>("featured");
  const [drawerProduct, setDrawerProduct] = useState<Product | null>(null);

  const hasFilters =
    query.trim().length > 0 ||
    activeLine !== "ALL" ||
    activeCategory !== "ALL" ||
    activeConcern !== "ALL";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = products.filter((product) => {
      if (activeLine !== "ALL" && product.line !== activeLine) return false;
      if (!matchesCategoryFilter(product, activeCategory)) return false;
      if (activeConcern !== "ALL" && !product.concerns?.includes(activeConcern)) {
        return false;
      }
      if (q) {
        const haystack = [
          product.name,
          product.line,
          product.subtitle,
          product.description,
          ...product.ingredients.keyActives.map((a) => a.name),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "name-asc") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === "line") {
      return [...list].sort((a, b) => a.line.localeCompare(b.line));
    }
    return [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [products, query, activeLine, activeCategory, activeConcern, sortBy]);

  function clearFilters() {
    setQuery("");
    setActiveLine("ALL");
    setActiveCategory("ALL");
    setActiveConcern("ALL");
  }

  return (
    <>
      {/* Editorial Catalogue Header */}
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
            <span className="text-ink">Catalogue</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-4">
              <Eyebrow tone="crimson">RED1 · Skincare Collection</Eyebrow>
              <Heading level="h1">
                Complete <em className="italic font-normal">formulation</em>{" "}
                catalogue
              </Heading>
              <Text size="lead" muted>
                Browse RNW Cosmetics&apos; four curated collections by name,
                active ingredient, routine step, or skin focus.
              </Text>
            </div>

            <div className="flex items-baseline gap-2 border-t border-hairline pt-4 lg:border-t-0 lg:pt-0">
              <span className="tabular-specs text-3xl font-light text-ink">
                {filtered.length}
              </span>
              <Caption>
                of {products.length} formulations
              </Caption>
            </div>
          </div>

          {/* Collection Quick-Links */}
          <div className="mt-10 flex flex-wrap gap-2">
            {lines.map((line) => (
              <Link
                key={line.id}
                href={`/collections/${line.slug}`}
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-hairline bg-surface px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-secondary transition-colors hover:border-ink hover:text-ink"
              >
                {line.name}
                <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* Search, Filter & Sort Controls + Results */}
      <Section tone="canvas" spacing="compact">
        <Container>
          {/* Control Bar */}
          <div className="grid gap-4 border-b border-hairline pb-8 lg:grid-cols-12 lg:items-end">
            {/* Search Input */}
            <div className="lg:col-span-5">
              <label
                htmlFor="catalog-search"
                className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
              >
                Search by product or active
              </label>
              <div className="relative mt-2 flex items-center">
                <Search
                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-ink-muted"
                  strokeWidth={1.5}
                />
                <input
                  id="catalog-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ceramide, niacinamide, hyaluronic..."
                  className="h-11 w-full rounded-[2px] border border-hairline-strong bg-surface pr-10 pl-10 text-[13px] text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 text-ink-muted hover:text-ink cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                )}
              </div>
            </div>

            {/* Routine Step Filter */}
            <div className="lg:col-span-3">
              <label
                htmlFor="filter-category"
                className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
              >
                Routine Step
              </label>
              <select
                id="filter-category"
                value={activeCategory}
                onChange={(e) =>
                  setActiveCategory(e.target.value as ProductCategory | "ALL")
                }
                className="mt-2 h-11 w-full rounded-[2px] border border-hairline-strong bg-surface px-3 text-[13px] text-ink focus:border-ink focus:outline-none"
              >
                <option value="ALL">All Steps</option>
                {ROUTINE_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.stepNumber} · {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Concern Filter */}
            <div className="lg:col-span-2">
              <label
                htmlFor="filter-concern"
                className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
              >
                Skin Focus
              </label>
              <select
                id="filter-concern"
                value={activeConcern}
                onChange={(e) => setActiveConcern(e.target.value)}
                className="mt-2 h-11 w-full rounded-[2px] border border-hairline-strong bg-surface px-3 text-[13px] text-ink focus:border-ink focus:outline-none"
              >
                <option value="ALL">All Focuses</option>
                {SKIN_CONCERNS.map((concern) => (
                  <option key={concern.id} value={concern.id}>
                    {concern.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div className="lg:col-span-2">
              <label
                htmlFor="sort-products"
                className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
              >
                <SlidersHorizontal className="h-3 w-3" strokeWidth={1.5} />
                Sort
              </label>
              <select
                id="sort-products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="mt-2 h-11 w-full rounded-[2px] border border-hairline-strong bg-surface px-3 text-[13px] text-ink focus:border-ink focus:outline-none"
              >
                <option value="featured">Featured First</option>
                <option value="name-asc">Name (A–Z)</option>
                <option value="line">Collection Line</option>
              </select>
            </div>
          </div>

          {/* Line Tabs */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter by RNW line"
              className="flex flex-wrap gap-2"
            >
              {(
                [
                  { id: "ALL", label: "All Lines" },
                  ...lines.map((l) => ({ id: l.id, label: l.name })),
                ] as Array<{ id: ProductLine | "ALL"; label: string }>
              ).map((tab) => {
                const isSelected = activeLine === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveLine(tab.id)}
                    className={cn(
                      "rounded-[2px] border px-3.5 py-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer",
                      isSelected
                        ? "border-obsidian bg-obsidian text-ivory"
                        : "border-hairline bg-transparent text-ink-secondary hover:border-ink hover:text-ink"
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 border-b border-crimson pb-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-crimson transition-opacity hover:opacity-75 cursor-pointer"
              >
                <X className="h-3 w-3" strokeWidth={1.75} />
                Clear Filters
              </button>
            )}
          </div>

          {/* Grid / Empty State */}
          {filtered.length === 0 ? (
            <div className="my-20 flex flex-col items-center justify-center rounded-[2px] border border-hairline bg-surface px-6 py-20 text-center">
              <Eyebrow>No Matching Entries</Eyebrow>
              <Heading level="h3" className="mt-3">
                No formulations match your current filters.
              </Heading>
              <Text size="sm" muted className="mt-2 max-w-md">
                Try searching a broader active ingredient (such as ceramide,
                niacinamide, or hyaluronic acid) or reset your active filters.
              </Text>
              <Button variant="primary" size="md" className="mt-6" onClick={clearFilters}>
                Reset Archive Filters
              </Button>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeLine}-${activeCategory}-${activeConcern}-${sortBy}-${query}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8"
              >
                {filtered.map((product) => (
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
                            onClick={() => setDrawerProduct(product)}
                            aria-label={`Quick view ${product.name}`}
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
                          Details
                          <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
                        </Link>
                      }
                    />
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </Container>
      </Section>

      <FormulationDrawer
        product={drawerProduct}
        onClose={() => setDrawerProduct(null)}
      />
    </>
  );
}
