import type { ProductCategory } from "@/types/product";

export interface CategoryMeta {
  id: ProductCategory;
  stepNumber: string;
  label: string;
  shortLabel: string;
  description: string;
}

export interface ConcernMeta {
  id: string;
  label: string;
  summary: string;
  accentToken: "crimson" | "sage" | "slate" | "ochre";
}

/**
 * Routine-step taxonomy for the curated Stage 04 flagship catalogue.
 */
export const ROUTINE_CATEGORIES: readonly CategoryMeta[] = [
  {
    id: "cleansers",
    stepNumber: "01",
    label: "Cleanse & Remove",
    shortLabel: "Cleanse",
    description: "Dissolve makeup, sunscreen, and daily buildup without tight residue.",
  },
  {
    id: "toners-and-pads",
    stepNumber: "02",
    label: "Prep & Tone",
    shortLabel: "Tone",
    description: "Restore baseline moisture immediately post-cleanse for smoother layering.",
  },
  {
    id: "concentrates-and-serums",
    stepNumber: "03",
    label: "Concentrate & Target",
    shortLabel: "Concentrate",
    description: "Address specific skin goals with focused, high-compatibility fluid serums.",
  },
  {
    id: "creams-and-moisturizers",
    stepNumber: "04",
    label: "Emulsions & Creams",
    shortLabel: "Moisturize",
    description: "Lock in hydration and support long-term skin barrier comfort.",
  },
] as const;

export const SKIN_CONCERNS: readonly ConcernMeta[] = [
  {
    id: "barrier",
    label: "Barrier Support",
    summary: "Ceramide, peptide, and squalane care for compromised or stressed skin.",
    accentToken: "sage",
  },
  {
    id: "hydration",
    label: "Deep Hydration",
    summary: "Multi-weight hyaluronic acid layers that draw and hold moisture cleanly.",
    accentToken: "slate",
  },
  {
    id: "brightening",
    label: "Tone & Radiance",
    summary: "Niacinamide-led brightening support for dullness and uneven tone.",
    accentToken: "crimson",
  },
  {
    id: "soothing",
    label: "Blemish & Soothing",
    summary: "Gentle purifying actives and botanical calm for reactive, blemish-prone skin.",
    accentToken: "ochre",
  },
] as const;
