import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Product, ProductLine } from "@/types/product";

export interface VesselSilhouetteProps {
  product: Product;
  className?: string;
}

const LINE_STAGE_TONE: Record<ProductLine, string> = {
  "DER. CONCENTRATE": "bg-gradient-to-b from-[#F5F2EE] via-[#EFEAE3] to-[#E6DED4]",
  "DER. SPECIAL": "bg-gradient-to-b from-[#F1F3F1] via-[#E7ECE9] to-[#DCE3DF]",
  "DER. CLEAR": "bg-gradient-to-b from-[#F4F2EC] via-[#ECE7DC] to-[#E1DACB]",
  "DER. MOIST": "bg-gradient-to-b from-[#EFF3F6] via-[#E5ECF1] to-[#D9E3EB]",
  "DER. PORE": "bg-surface-muted",
  "DER. BLANC": "bg-rose-soft/60",
  "DER. ADVANCED": "bg-surface-muted",
  "DER. THERAPY": "bg-surface-muted",
  "DER. CARE": "bg-surface-muted",
  "DER. RENEW": "bg-surface-muted",
  "CROSS-LINE": "bg-surface-muted",
};

const LINE_ACCENT_DOT: Record<ProductLine, string> = {
  "DER. CONCENTRATE": "bg-crimson",
  "DER. SPECIAL": "bg-sage",
  "DER. CLEAR": "bg-ochre",
  "DER. MOIST": "bg-slate",
  "DER. PORE": "bg-ink",
  "DER. BLANC": "bg-rose",
  "DER. ADVANCED": "bg-ink",
  "DER. THERAPY": "bg-sage",
  "DER. CARE": "bg-ink",
  "DER. RENEW": "bg-slate",
  "CROSS-LINE": "bg-ink",
};

/**
 * Drop-in media frame for RED1 product cards.
 * - If a verified local or licensed `product.images.primary.src` is provided, renders `next/image`.
 * - Otherwise displays a calm, unbranded architectural vessel silhouette proportioned by line
 *   so zero counterfeit labels or scraped third-party imagery appear.
 */
export function VesselSilhouette({ product, className }: VesselSilhouetteProps) {
  const { src, alt } = product.images.primary;

  if (src) {
    return (
      <div className={cn("relative h-full w-full", className)}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
    );
  }

  const tone = LINE_STAGE_TONE[product.line];
  const dot = LINE_ACCENT_DOT[product.line];
  const isJar = product.line === "DER. SPECIAL" || product.category === "creams-and-moisturizers";
  const isTall = product.line === "DER. CLEAR" || product.line === "DER. MOIST";

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "relative flex h-full w-full flex-col items-center justify-center px-8 py-10",
        tone,
        className
      )}
    >
      {/* Subtle architectural plinth shadow */}
      <div
        aria-hidden="true"
        className="absolute bottom-[16%] h-4 w-[52%] rounded-full bg-ink/10 blur-md"
      />

      {/* Unbranded vessel silhouette */}
      <div className="relative flex flex-col items-center">
        {isJar ? (
          <>
            <div className="h-6 w-28 rounded-t-[2px] border border-ink/15 bg-obsidian shadow-[var(--shadow-subtle)]" />
            <div className="flex h-24 w-32 flex-col items-center justify-center rounded-b-[4px] border border-hairline-strong/80 bg-gradient-to-b from-surface via-surface/95 to-surface-muted shadow-[var(--shadow-card)]">
              <span className={cn("h-1.5 w-1.5 rounded-full", dot)} />
              <span className="mt-2.5 tabular-specs text-[9px] uppercase tracking-[0.18em] text-ink-muted">
                {product.size}
              </span>
            </div>
          </>
        ) : isTall ? (
          <>
            <div className="h-3 w-12 rounded-t-[2px] border border-ink/15 bg-obsidian" />
            <div className="h-5 w-8 border-x border-ink/15 bg-obsidian/90" />
            <div className="h-2 w-12 border-x border-hairline-strong/70 bg-surface-muted" />
            <div className="flex h-44 w-20 flex-col items-center justify-center rounded-[3px] border border-hairline-strong/80 bg-gradient-to-r from-surface-muted/70 via-surface to-surface-muted/80 shadow-[var(--shadow-card)]">
              <span className={cn("h-1.5 w-1.5 rounded-full", dot)} />
              <span className="mt-3 tabular-specs text-[9px] uppercase tracking-[0.18em] text-ink-muted">
                {product.size}
              </span>
            </div>
          </>
        ) : (
          /* Dropper ampoule silhouette for DER. CONCENTRATE */
          <>
            <div className="h-8 w-5 rounded-t-full bg-obsidian" />
            <div className="h-3 w-9 border-x border-ink/15 bg-obsidian/90" />
            <div className="h-2 w-11 border-x border-hairline-strong/70 bg-surface-muted" />
            <div className="flex h-36 w-16 flex-col items-center justify-center rounded-[3px] border border-hairline-strong/80 bg-gradient-to-r from-surface-muted/65 via-surface/95 to-surface-muted/75 shadow-[var(--shadow-card)]">
              <span className={cn("h-1.5 w-1.5 rounded-full", dot)} />
              <span className="mt-3 tabular-specs text-[9px] uppercase tracking-[0.16em] text-ink-muted">
                {product.size}
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

