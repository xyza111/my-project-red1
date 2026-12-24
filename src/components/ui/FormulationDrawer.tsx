"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus, X } from "lucide-react";
import { EASE_EDITORIAL } from "@/components/motion";
import { useInquiryBag } from "@/components/providers/InquiryBagContext";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Caption, Eyebrow, Heading, Text } from "@/components/ui/Typography";
import { VesselSilhouette } from "@/components/ui/VesselSilhouette";
import { formatPriceUsd } from "@/lib/format";
import type { Product } from "@/types/product";

export interface FormulationDrawerProps {
  product: Product | null;
  onClose: () => void;
}

export function FormulationDrawer({ product, onClose }: FormulationDrawerProps) {
  const { addItem } = useInquiryBag();

  useEffect(() => {
    if (!product) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="formulation-drawer-title"
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close formulation details"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-obsidian/45 cursor-pointer"
          />

          {/* Slide-over panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
            className="relative flex h-full w-full max-w-lg flex-col bg-canvas shadow-[var(--shadow-pedestal)]"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-hairline px-6 py-4 sm:px-8">
              <Eyebrow>{product.line}</Eyebrow>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-hairline text-ink-secondary transition-colors hover:border-ink hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-hairline">
                <VesselSilhouette product={product} />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <Badge variant="outline">{product.size}</Badge>
                {product.featured && (
                  <Badge variant="crimson">Signature</Badge>
                )}
              </div>

              <Heading
                level="h2"
                id="formulation-drawer-title"
                className="mt-4 text-[clamp(1.65rem,2.6vw,2.15rem)]"
              >
                {product.name}
              </Heading>

              <p className="mt-2 font-mono text-[12px] text-ink-muted">
                {formatPriceUsd(product.price)}
              </p>

              <Text size="body" muted className="mt-4">
                {product.description}
              </Text>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  variant="crimson"
                  size="md"
                  onClick={() => {
                    addItem({ product }, true);
                    onClose();
                  }}
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Add to Inquiry
                </Button>
                <Link href={`/products/${product.slug}`} onClick={onClose}>
                  <Button variant="secondary" size="md">
                    Full Specification
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Button>
                </Link>
              </div>

              {/* Variants */}
              {product.variants && product.variants.length > 0 && (
                <div className="mt-7 border-t border-hairline pt-6">
                  <Caption className="block text-ink-muted">
                    Available Sizes
                  </Caption>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.variants.map((variant) => (
                      <div
                        key={variant.id}
                        className="rounded-[2px] border border-hairline bg-surface px-3 py-2 text-[12px] text-ink"
                      >
                        <span className="font-medium">{variant.size}</span>
                        <span className="ml-2 text-ink-muted">{variant.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Verified Actives */}
              <div className="mt-7 border-t border-hairline pt-6">
                <Caption className="block text-ink-muted">
                  Key Actives
                </Caption>
                <dl className="mt-3 divide-y divide-hairline">
                  {product.ingredients.keyActives.map((active) => (
                    <div key={active.name} className="py-3">
                      <dt className="text-[13px] font-medium text-ink">
                        {active.name}
                      </dt>
                      <dd className="mt-0.5 text-[13px] leading-relaxed text-ink-secondary">
                        {active.role}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Verified Benefits */}
              <div className="mt-7 border-t border-hairline pt-6">
                <Caption className="block text-ink-muted">
                  Documented Focus
                </Caption>
                <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-ink-secondary">
                  {product.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-crimson"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sources */}
              <div className="mt-7 border-t border-hairline pt-6">
                <Caption className="block text-ink-muted">
                  References
                </Caption>
                <div className="mt-3 flex flex-wrap gap-3">
                  {(product.sources ?? [
                    { label: "Primary Reference", url: product.sourceUrl, kind: "retailer" },
                  ]).map((source) => (
                    <a
                      key={`${source.label}-${source.url}`}
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 border-b border-hairline-strong pb-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-crimson hover:text-crimson"
                    >
                      {source.label}
                      <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
