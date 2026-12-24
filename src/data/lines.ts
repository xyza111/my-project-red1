import type { CollectionLine } from "@/types/product";

/**
 * Curated Stage 04 flagship subset of verified RNW Cosmetics product lines.
 * Extensible: additional verified lines (DER. PORE, DER. BLANC, DER. ADVANCED,
 * DER. THERAPY, DER. CARE, DER. RENEW) can be appended cleanly in later stages.
 */
export const FLAGSHIP_LINES: readonly CollectionLine[] = [
  {
    id: "DER. CONCENTRATE",
    slug: "der-concentrate",
    name: "DER. CONCENTRATE",
    focus: "Targeted Active Ampoules",
    summary:
      "Precision fluid serums isolating core dermatological concerns—barrier reinforcement, brightening, multi-depth hydration, and gentle calming care.",
    accentToken: "crimson",
  },
  {
    id: "DER. SPECIAL",
    slug: "der-special",
    name: "DER. SPECIAL",
    focus: "Intensive Barrier Care",
    summary:
      "Ceramide-led restorative formulas designed to seal in hydration, comfort sensitized skin, and reinforce everyday barrier resilience.",
    accentToken: "sage",
  },
  {
    id: "DER. CLEAR",
    slug: "der-clear",
    name: "DER. CLEAR",
    focus: "Purifying Cleanse & Prep",
    summary:
      "Non-stripping cleansers, oil emulsifiers, and gentle acid exfoliation engineered to lift makeup and impurities while respecting skin balance.",
    accentToken: "ochre",
  },
  {
    id: "DER. MOIST",
    slug: "der-moist",
    name: "DER. MOIST",
    focus: "Multi-Depth Hydration",
    summary:
      "Layered hyaluronic acid toners, emulsions, and aqua creams calibrated to restore moisture equilibrium across dry and dehydrated skin.",
    accentToken: "slate",
  },
] as const;

export const FLAGSHIP_LINE_IDS = FLAGSHIP_LINES.map((line) => line.id);
