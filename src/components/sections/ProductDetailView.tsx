"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Eye,
  FileText,
  Plus,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { EASE_EDITORIAL, ProductStage3D } from "@/components/motion";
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
import { ROUTINE_CATEGORIES } from "@/data/categories";
import { formatCardPrice, formatPriceUsd } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { CollectionLine, Product } from "@/types/product";

export interface ProductDetailViewProps {
  product: Product;
  line: CollectionLine | undefined;
  relatedProducts: readonly Product[];
}

type DetailTab = "actives" | "routine" | "provenance";

export function ProductDetailView({
  product,
  line,
  relatedProducts,
}: ProductDetailViewProps) {
  const { addItem } = useInquiryBag();
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
    product.variants?.[0]?.id ?? null
  );
  const [activeTab, setActiveTab] = useState<DetailTab>("actives");
  const [drawerProduct, setDrawerProduct] = useState<Product | null>(null);

  const selectedVariant =
    product.variants?.find((v) => v.id === selectedVariantId) ?? null;

  const displaySize = selectedVariant?.size ?? product.size;
  const displayPrice = selectedVariant ? selectedVariant.price : product.price;

  const routineMeta = ROUTINE_CATEGORIES.find((cat) => {
    if (cat.id === "creams-and-moisturizers") {
      return (
        product.category === "creams-and-moisturizers" ||
        product.category === "emulsions-and-lotions"
      );
    }
    if (cat.id === "toners-and-pads") {
      return (
        product.category === "toners-and-pads" ||
        product.category === "mists" ||
        product.category === "masks-and-packs"
      );
    }
    return cat.id === product.category;
  });

  const detailTabs: Array<{ id: DetailTab; label: string }> = [
    { id: "actives", label: "Key Actives & Benefits" },
    { id: "routine", label: "Routine Placement" },
    { id: "provenance", label: "References" },
  ];

  return (
    <>
      {/* Breadcrumb + Split Editorial PDP */}
      <Section tone="canvas" spacing="compact" className="border-b border-hairline">
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
          >
            <Link href="/" className="transition-colors hover:text-ink">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/products" className="transition-colors hover:text-ink">
              Catalogue
            </Link>
            {line && (
              <>
                <span aria-hidden="true">/</span>
                <Link
                  href={`/collections/${line.slug}`}
                  className="transition-colors hover:text-ink"
                >
                  {line.name}
                </Link>
              </>
            )}
            <span aria-hidden="true">/</span>
            <span className="text-ink">{product.name}</span>
          </nav>

          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: 3D-Inspired Product Stage */}
            <div className="lg:col-span-6 lg:sticky lg:top-28">
              <ProductStage3D maxTilt={4.5} className="mx-auto max-w-xl">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] border border-hairline bg-surface-muted shadow-[var(--shadow-pedestal)]">
                  <VesselSilhouette product={product} />
                </div>
              </ProductStage3D>
            </div>

            {/* Right: Formulation Details & Actions */}
            <div className="space-y-8 lg:col-span-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  {line ? (
                    <Link href={`/collections/${line.slug}`}>
                      <Badge variant="crimson">{product.line}</Badge>
                    </Link>
                  ) : (
                    <Badge variant="crimson">{product.line}</Badge>
                  )}
                  <Badge variant="outline">{displaySize}</Badge>
                  {product.featured && (
                    <Badge variant="neutral">Signature</Badge>
                  )}
                </div>

                <Heading level="h1" className="text-ink">
                  {product.name}
                </Heading>

                <Text size="lead" muted>
                  {product.subtitle}
                </Text>
              </div>

              {/* Price Display Guard */}
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-y border-hairline py-5">
                <div>
                  <Caption className="block text-ink-muted">
                    International Retail Price (USD)
                  </Caption>
                  <p className="mt-1 font-display text-2xl font-normal text-ink">
                    {formatPriceUsd(displayPrice)}
                  </p>
                </div>
                <Caption tone="muted">Global Availability</Caption>
              </div>

              {/* Editorial Description */}
              <Text size="body" muted>
                {product.description}
              </Text>

              {/* Variant Selector */}
              {product.variants && product.variants.length > 0 && (
                <div className="space-y-3">
                  <Caption className="block text-ink-muted">
                    Select Size
                  </Caption>
                  <div className="flex flex-wrap gap-2.5">
                    {product.variants.map((variant) => {
                      const active = variant.id === selectedVariantId;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => setSelectedVariantId(variant.id)}
                          className={cn(
                            "flex items-center gap-2 rounded-[2px] border px-4 py-2.5 text-[12px] transition-colors cursor-pointer",
                            active
                              ? "border-obsidian bg-obsidian text-ivory"
                              : "border-hairline-strong bg-surface text-ink hover:border-ink"
                          )}
                        >
                          {active && <Check className="h-3 w-3" strokeWidth={2} />}
                          <span className="font-medium tabular-nums">
                            {variant.size}
                          </span>
                          <span
                            className={cn(
                              "text-[11px]",
                              active ? "text-ivory/70" : "text-ink-muted"
                            )}
                          >
                            {variant.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Skin Types */}
              {product.skinTypes && product.skinTypes.length > 0 && (
                <div className="space-y-2.5">
                  <Caption className="block text-ink-muted">
                    Skin Types
                  </Caption>
                  <div className="flex flex-wrap gap-2">
                    {product.skinTypes.map((type) => (
                      <Badge key={type} variant="neutral">
                        {type}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Primary + Secondary CTAs */}
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <Button
                  variant="primary"
                  size="lg"
                  className="flex-1"
                  onClick={() =>
                    addItem(
                      {
                        product,
                        variantId: selectedVariant?.id,
                        size: displaySize,
                      },
                      true
                    )
                  }
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Inquire / Request Availability
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => setDrawerProduct(product)}
                >
                  <FileText className="h-3.5 w-3.5" strokeWidth={1.65} />
                  Quick Sheet
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Interactive Specification Tabs */}
      <Section tone="surface" spacing="default" className="border-b border-hairline">
        <Container>
          <div
            role="tablist"
            aria-label="Formulation details"
            className="flex gap-6 overflow-x-auto border-b border-hairline"
          >
            {detailTabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "relative shrink-0 pb-4 font-sans text-[11px] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer",
                    active ? "text-ink" : "text-ink-muted hover:text-ink"
                  )}
                >
                  {tab.label}
                  {active && (
                    <motion.span
                      layoutId="pdpActiveTab"
                      transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                      className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-crimson"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-8">
            <AnimatePresence mode="wait">
              {activeTab === "actives" && (
                <motion.div
                  key="actives"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="grid gap-12 lg:grid-cols-12"
                >
                  <div className="lg:col-span-7">
                    <Eyebrow>Key Active Ingredients</Eyebrow>
                    <dl className="mt-4 divide-y divide-hairline border-t border-hairline">
                      {product.ingredients.keyActives.map((active) => (
                        <div
                          key={active.name}
                          className="grid gap-2 py-4 sm:grid-cols-12"
                        >
                          <dt className="text-[14px] font-medium text-ink sm:col-span-5">
                            {active.name}
                          </dt>
                          <dd className="text-[13px] leading-relaxed text-ink-secondary sm:col-span-7">
                            {active.role}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="lg:col-span-5">
                    <Eyebrow>Documented Benefits</Eyebrow>
                    <ul className="mt-4 space-y-3 border-t border-hairline pt-4 text-[14px] leading-relaxed text-ink-secondary">
                      {product.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}

              {activeTab === "routine" && (
                <motion.div
                  key="routine"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="max-w-2xl space-y-4"
                >
                  <Eyebrow>Step Placement</Eyebrow>
                  <Heading level="h3">
                    {routineMeta
                      ? `Step ${routineMeta.stepNumber} — ${routineMeta.label}`
                      : "Targeted Daily Care"}
                  </Heading>
                  <Text size="body" muted>
                    {routineMeta?.description ??
                      "Integrates into a minimal derm-cosmetic daily routine according to individual skin needs."}
                  </Text>
                  <p className="border-t border-hairline pt-4 text-[12px] leading-relaxed text-ink-muted">
                    Exact drop/application counts, patch-test notices, and
                    regulatory precautions should be confirmed directly against
                    official physical product packaging prior to use.
                  </p>
                </motion.div>
              )}

              {activeTab === "provenance" && (
                <motion.div
                  key="provenance"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="max-w-2xl space-y-5"
                >
                  <Eyebrow>Key References</Eyebrow>
                  <Text size="sm" muted>
                    Formulation details and ingredient notes draw directly from
                    the listed external sources below.
                  </Text>
                  <div className="flex flex-wrap gap-3 pt-1">
                    {(
                      product.sources ?? [
                        {
                          label: "Primary Reference",
                          url: product.sourceUrl,
                          kind: "retailer",
                        },
                      ]
                    ).map((source) => (
                      <a
                        key={`${source.label}-${source.url}`}
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-[2px] border border-hairline-strong bg-canvas px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-crimson hover:text-crimson"
                      >
                        {source.label}
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </a>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Container>
      </Section>

      {/* Curated "Pair With / More from this Line" */}
      {relatedProducts.length > 0 && (
        <Section tone="canvas" spacing="default">
          <Container>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <Eyebrow>Curated Pairings</Eyebrow>
                <Heading level="h2">
                  Pair with &amp; <em className="italic font-normal">explore more</em>
                </Heading>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-1 border-b border-hairline-strong pb-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-crimson hover:text-crimson"
              >
                All Formulations
                <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
              </Link>
            </div>

            <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((peer) => (
                <ProductCardFrame
                  key={peer.id}
                  media={<VesselSilhouette product={peer} />}
                  quickAction={
                    <button
                      type="button"
                      onClick={() => setDrawerProduct(peer)}
                      aria-label={`Quick view ${peer.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-hairline bg-surface text-ink transition-colors hover:border-ink hover:text-crimson cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" strokeWidth={1.65} />
                    </button>
                  }
                  eyebrow={peer.line}
                  meta={peer.size}
                  title={
                    <Link
                      href={`/products/${peer.slug}`}
                      className="transition-colors hover:text-crimson"
                    >
                      {peer.name}
                    </Link>
                  }
                  subtitle={peer.subtitle}
                  footerLeft={
                    <span className="text-[11px] text-ink-muted">
                      {formatCardPrice(peer.price)}
                    </span>
                  }
                  footerRight={
                    <Link
                      href={`/products/${peer.slug}`}
                      className="inline-flex items-center gap-1 uppercase"
                    >
                      View
                      <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
                    </Link>
                  }
                />
              ))}
            </div>
          </Container>
        </Section>
      )}

      <FormulationDrawer
        product={drawerProduct}
        onClose={() => setDrawerProduct(null)}
      />
    </>
  );
}
