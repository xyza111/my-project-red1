/**
 * Provenance-aware TypeScript product data architecture for RED1.
 * Tailored to RNW Cosmetics for an international / global audience (USD / $).
 *
 * No fabricated product records live here. Any unverified price, INCI list,
 * or image license MUST remain explicitly null / flagged until confirmed.
 */

export type ProductCategory =
  | "cleansers"
  | "toners-and-pads"
  | "concentrates-and-serums"
  | "emulsions-and-lotions"
  | "creams-and-moisturizers"
  | "masks-and-packs"
  | "eye-neck-and-lip"
  | "mists"
  | "body-care"
  | "suncare"
  | "sets-and-kits";

export type ProductLine =
  | "DER. CONCENTRATE"
  | "DER. CLEAR"
  | "DER. MOIST"
  | "DER. SPECIAL"
  | "DER. PORE"
  | "DER. BLANC"
  | "DER. ADVANCED"
  | "DER. THERAPY"
  | "DER. CARE"
  | "DER. RENEW"
  | "CROSS-LINE";

export type VerificationStatus =
  | "verified"
  | "partial"
  | "pending-global-price";

export type ImageRightsStatus =
  | "licensed"
  | "owned-photography"
  | "editorial-unbranded"
  | "reference-only";

export interface SourceReference {
  label: string;
  url: string;
  kind: "official" | "distributor" | "ingredient-db" | "retailer";
  verifiedAt?: string;
}

export interface ActiveIngredient {
  name: string;
  concentration?: string;
  role: string;
}

export interface ProductMedia {
  /** Local public/ path or licensed HTTPS URL. Omit for reference-only entries. */
  src?: string;
  alt: string;
  aspectRatio?: "portrait" | "square" | "editorial";
  rightsStatus: ImageRightsStatus;
  sourceUrl?: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  /** Standard volume or net weight string, e.g. "30 mL" or "50 g". */
  size: string;
  sku?: string;
  /** Verified official selling price in USD ($). Must stay null until confirmed. */
  price: number | null;
  /** Verified official original / list price in USD ($), if available. */
  originalPrice?: number | null;
  inStock?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  sku?: string;
  brand: "RNW Cosmetics";
  name: string;
  subtitle: string;
  line: ProductLine;
  category: ProductCategory;
  description: string;
  /** Default display size (e.g. "30 mL", "50 g", "60 pads"). */
  size: string;
  phLevel?: string;
  /** Currency locked to USD ($) for the international storefront. */
  currency: "USD";
  /** Verified official selling price in USD ($). Strictly null if unavailable. */
  price: number | null;
  /** Verified official original / list price in USD ($), if applicable. */
  originalPrice?: number | null;
  /** Highlighted verified functional actives. */
  ingredients: {
    keyActives: ActiveIngredient[];
    fullInci?: string[];
  };
  benefits: string[];
  skinTypes?: string[];
  concerns?: string[];
  variants?: ProductVariant[];
  images: {
    primary: ProductMedia;
    gallery?: ProductMedia[];
  };
  badges?: string[];
  featured?: boolean;
  /** Primary canonical reference URL for this product's details. */
  sourceUrl: string;
  /** Additional supporting references (ingredient DBs, distributors, etc.). */
  sources?: SourceReference[];
  verificationStatus: VerificationStatus;
}

export interface CollectionLine {
  id: ProductLine;
  slug: string;
  name: string;
  focus: string;
  summary: string;
  accentToken: "crimson" | "sage" | "slate" | "ochre" | "rose";
}
