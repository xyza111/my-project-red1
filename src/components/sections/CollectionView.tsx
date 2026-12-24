"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Eye, Plus } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion";
import { useInquiryBag } from "@/components/providers/InquiryBagContext";
import {
  Badge,
  Caption,
  Eyebrow,
  FormulationDrawer,
  Heading,
  ProductCardFrame,
  Text,
  VesselSilhouette,
} from "@/components/ui";
import { formatCardPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { CollectionLine, Product } from "@/types/product";

export interface CollectionViewProps {
  line: CollectionLine;
  allLines: readonly CollectionLine[];
  products: readonly Product[];
}

const HERO_SURFACE: Record<CollectionLine["accentToken"], string> = {
  crimson: "bg-gradient-to-b from-crimson-soft/45 to-canvas",
  sage: "bg-gradient-to-b from-sage-soft/55 to-canvas",
  slate: "bg-gradient-to-b from-slate-soft/55 to-canvas",
  ochre: "bg-gradient-to-b from-ochre-soft/65 to-canvas",
  rose: "bg-gradient-to-b from-rose-soft/50 to-canvas",
};

const ACCENT_DOT: Record<CollectionLine["accentToken"], string> = {
  crimson: "bg-crimson",
  sage: "bg-sage",
  slate: "bg-slate",
  ochre: "bg-ochre",
  rose: "bg-rose",
};

export function CollectionView({
  line,
  allLines,
  products,
}: CollectionViewProps) {
  const { addItem } = useInquiryBag();
  const [drawerProduct, setDrawerProduct] = useState<Product | null>(null);

  return (
    <>
      {/* Line-Specific Editorial Hero */}
      <section
        className={cn("border-b border-hairline py-14 md:py-20", HERO_SURFACE[line.accentToken])}
      >
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
          >
            <Link href="/" className="transition-colors hover:text-ink">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/products" className="transition-colors hover:text-ink">
              Catalogue
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">{line.name}</span>
          </nav>

          <Reveal immediate className="grid items-end gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={cn("h-2 w-2 rounded-full", ACCENT_DOT[line.accentToken])}
                />
                <Eyebrow>{line.focus}</Eyebrow>
              </div>
              <Heading level="display">{line.name}</Heading>
              <Text size="lead" muted className="max-w-2xl">
                {line.summary}
              </Text>
            </div>

            <div className="flex items-baseline gap-2 lg:col-span-4 lg:justify-end">
              <span className="tabular-specs text-4xl font-light text-ink">
                0{products.length}
              </span>
              <Caption>
                {products.length === 1 ? "Formulation" : "Formulations"}
              </Caption>
            </div>
          </Reveal>

          {/* Sibling Flagship Lines Quick-Switcher */}
          <div className="mt-12 flex flex-wrap gap-2 border-t border-hairline pt-6">
            {allLines.map((item) => {
              const active = item.id === line.id;
              return (
                <Link
                  key={item.id}
                  href={`/collections/${item.slug}`}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-[2px] border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors",
                    active
                      ? "border-obsidian bg-obsidian text-ivory"
                      : "border-hairline bg-canvas/80 text-ink-secondary hover:border-ink hover:text-ink"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn("h-1.5 w-1.5 rounded-full", ACCENT_DOT[item.accentToken])}
                  />
                  {item.name}
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Filtered Collection Grid */}
      <Section tone="canvas" spacing="default">
        <Container>
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
            {products.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 0.05} className="h-full">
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
                      className="transition-colors hover:text-crimson"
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
              </Reveal>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-8 sm:flex-row sm:items-center">
            <Text size="sm" muted>
              Explore complementary steps across the complete RNW ecosystem.
            </Text>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 border-b border-hairline-strong pb-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-crimson hover:text-crimson"
            >
              View Full Catalogue
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
            </Link>
          </div>
        </Container>
      </Section>

      <FormulationDrawer
        product={drawerProduct}
        onClose={() => setDrawerProduct(null)}
      />
    </>
  );
}
