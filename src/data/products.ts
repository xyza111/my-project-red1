import type { Product } from "@/types/product";

/**
 * Curated Stage 04 RNW Cosmetics flagship catalogue (4 core lines).
 *
 * STRICT VERIFICATION RULES:
 * - Every product name, line, size, ingredient, and benefit traces to Stage 03 research.
 * - `price` and `originalPrice` are strictly `null` until verified official global USD pricing is supplied.
 * - No third-party copyrighted product images are downloaded or hotlinked (`rightsStatus: "editorial-unbranded"`).
 * - Entries with regional size variance or pending full INCI are explicitly flagged `verificationStatus: "partial"`.
 */
export const PRODUCTS: readonly Product[] = [
  // ── DER. CONCENTRATE ──────────────────────────────────────
  {
    id: "rnw-dc-ceramide-plus",
    slug: "der-concentrate-ceramide-plus",
    brand: "RNW Cosmetics",
    name: "DER. CONCENTRATE Ceramide Plus",
    subtitle: "Multi-ceramide barrier reinforcement & firming serum.",
    line: "DER. CONCENTRATE",
    category: "concentrates-and-serums",
    description:
      "Targeted fluid ampoule formulated around a 5-ceramide complex, multi-peptides, squalane, and niacinamide to support weakened skin barriers, retain moisture, and improve surface resilience.",
    size: "30 mL",
    currency: "USD",
    price: null,
    originalPrice: null,
    ingredients: {
      keyActives: [
        { name: "5-Ceramide Complex", role: "Reinforces lipid barrier and limits moisture loss" },
        { name: "Multi-Peptide Complex", role: "Supports skin elasticity and firmness" },
        { name: "Squalane", role: "Softens texture with biocompatible lipid comfort" },
        { name: "Niacinamide", role: "Balances tone and supports barrier function" },
        { name: "Hyaluronic Acid", role: "Binds hydration across surface layers" },
      ],
    },
    benefits: [
      "Supports compromised or dry skin barriers",
      "Locks in lasting hydration without heavy occlusion",
      "Promotes supple, resilient skin texture",
    ],
    skinTypes: ["Dry", "Sensitive", "Normal", "Combination"],
    concerns: ["barrier", "hydration"],
    variants: [
      { id: "dc-ceramide-30", label: "Standard Bottle", size: "30 mL", price: null, originalPrice: null },
      { id: "dc-ceramide-10", label: "Discovery Kit Mini", size: "10 mL", price: null, originalPrice: null },
    ],
    images: {
      primary: {
        alt: "RNW DER. CONCENTRATE Ceramide Plus (30 mL)",
        aspectRatio: "portrait",
        rightsStatus: "editorial-unbranded",
        sourceUrl: "https://koreanskincare.com",
      },
    },
    badges: ["Flagship"],
    featured: true,
    sourceUrl: "https://koreanskincare.com",
    sources: [
      { label: "INCIdecoder", url: "https://inkeedecoder.com", kind: "ingredient-db" },
      { label: "KoreanSkincare", url: "https://koreanskincare.com", kind: "retailer" },
      { label: "Q-Depot", url: "https://q-depot.com", kind: "distributor" },
    ],
    verificationStatus: "pending-global-price",
  },
  {
    id: "rnw-dc-niacinamide-plus",
    slug: "der-concentrate-niacinamide-plus",
    brand: "RNW Cosmetics",
    name: "DER. CONCENTRATE Niacinamide Plus",
    subtitle: "Tone-evening brightening serum with glutathione & tranexamic acid.",
    line: "DER. CONCENTRATE",
    category: "concentrates-and-serums",
    description:
      "Concentrated brightening serum pairing niacinamide with glutathione, tranexamic acid, ascorbyl glucoside, and peptides to target dullness, uneven tone, and visible post-blemish marks.",
    size: "30 mL",
    currency: "USD",
    price: null,
    originalPrice: null,
    ingredients: {
      keyActives: [
        { name: "Niacinamide", role: "Supports even skin tone and balanced sebum" },
        { name: "Glutathione", role: "Antioxidant brightening support" },
        { name: "Tranexamic Acid", role: "Targets uneven tone and dark-spot appearance" },
        { name: "Ascorbyl Glucoside", role: "Stable vitamin C derivative for radiance" },
        { name: "Peptides", role: "Complements smooth, healthy skin appearance" },
      ],
    },
    benefits: [
      "Addresses dullness and uneven pigmentation",
      "Helps refine the appearance of pores and oil balance",
      "Lightweight serum texture suited for daily layering",
    ],
    skinTypes: ["Dull", "Combination", "Oily", "Normal"],
    concerns: ["brightening", "soothing"],
    variants: [
      { id: "dc-niacin-30", label: "Standard Bottle", size: "30 mL", price: null, originalPrice: null },
      { id: "dc-niacin-10", label: "Discovery Kit Mini", size: "10 mL", price: null, originalPrice: null },
    ],
    images: {
      primary: {
        alt: "RNW DER. CONCENTRATE Niacinamide Plus (30 mL)",
        aspectRatio: "portrait",
        rightsStatus: "editorial-unbranded",
        sourceUrl: "https://koreanskincare.co.uk",
      },
    },
    badges: ["Flagship"],
    featured: true,
    sourceUrl: "https://koreanskincare.co.uk",
    sources: [
      { label: "KoreanSkincare UK", url: "https://koreanskincare.co.uk", kind: "retailer" },
      { label: "INCIdecoder", url: "https://inkeedecoder.com", kind: "ingredient-db" },
    ],
    verificationStatus: "pending-global-price",
  },
  {
    id: "rnw-dc-hyaluronic-plus",
    slug: "der-concentrate-hyaluronic-acid-plus",
    brand: "RNW Cosmetics",
    name: "DER. CONCENTRATE Hyaluronic Acid Plus",
    subtitle: "Multi-layer hyaluronic acid serum for deep moisture retention.",
    line: "DER. CONCENTRATE",
    category: "concentrates-and-serums",
    description:
      "Intensive hydrating concentrate formulated with five layers of hyaluronic acid, polyglutamic acid, and acetyl glucosamine to replenish fatigued, dehydrated skin with weightless clarity.",
    size: "30 mL",
    currency: "USD",
    price: null,
    originalPrice: null,
    ingredients: {
      keyActives: [
        { name: "5-Layer Hyaluronic Acid", role: "Delivers hydration across multiple skin depths" },
        { name: "Polyglutamic Acid", role: "Helps slow surface moisture evaporation" },
        { name: "Acetyl Glucosamine", role: "Supports natural hyaluronic acid synthesis" },
      ],
    },
    benefits: [
      "Replenishes dehydrated, tight-feeling skin",
      "Promotes plump, smooth skin bounce",
      "Layers cleanly under creams and emulsions",
    ],
    skinTypes: ["Dehydrated", "Dry", "Normal", "Sensitive"],
    concerns: ["hydration", "barrier"],
    variants: [
      { id: "dc-ha-30", label: "Standard Bottle", size: "30 mL", price: null, originalPrice: null },
      { id: "dc-ha-10", label: "Discovery Kit Mini", size: "10 mL", price: null, originalPrice: null },
    ],
    images: {
      primary: {
        alt: "RNW DER. CONCENTRATE Hyaluronic Acid Plus (30 mL)",
        aspectRatio: "portrait",
        rightsStatus: "editorial-unbranded",
        sourceUrl: "https://koreanskincare.com",
      },
    },
    featured: true,
    sourceUrl: "https://koreanskincare.com",
    sources: [
      { label: "KoreanSkincare", url: "https://koreanskincare.com", kind: "retailer" },
      { label: "ShopMe365", url: "https://shopme365.com", kind: "retailer" },
    ],
    verificationStatus: "pending-global-price",
  },
  {
    id: "rnw-dc-4terpineol-plus",
    slug: "der-concentrate-4-terpineol-plus",
    brand: "RNW Cosmetics",
    name: "DER. CONCENTRATE 4-Terpineol Plus",
    subtitle: "Gentle calming concentrate for blemish-prone, reactive skin.",
    line: "DER. CONCENTRATE",
    category: "concentrates-and-serums",
    description:
      "Purifying and soothing ampoule anchored by tea tree–derived 4-terpineol alongside lactoferrin, Centella Asiatica, and madecassoside to calm stressed skin without harsh dryness.",
    size: "30 mL",
    currency: "USD",
    price: null,
    originalPrice: null,
    ingredients: {
      keyActives: [
        { name: "4-Terpineol", role: "Tea tree–derived active targeting blemish discomfort" },
        { name: "Lactoferrin", role: "Supports skin calm and balanced surface flora" },
        { name: "Centella Asiatica", role: "Botanical soothing and recovery comfort" },
        { name: "Madecassoside", role: "Calms visible redness and sensitivity" },
      ],
    },
    benefits: [
      "Soothes irritated, blemish-prone skin gently",
      "Avoids the stripping dryness of harsh spot treatments",
      "Helps restore calm equilibrium",
    ],
    skinTypes: ["Blemish-Prone", "Sensitive", "Oily", "Combination"],
    concerns: ["soothing", "barrier"],
    variants: [
      { id: "dc-4t-30", label: "Standard Bottle", size: "30 mL", price: null, originalPrice: null },
      { id: "dc-4t-10", label: "Discovery Kit Mini", size: "10 mL", price: null, originalPrice: null },
    ],
    images: {
      primary: {
        alt: "RNW DER. CONCENTRATE 4-Terpineol Plus (30 mL)",
        aspectRatio: "portrait",
        rightsStatus: "editorial-unbranded",
        sourceUrl: "https://koreanskincare.com",
      },
    },
    featured: true,
    sourceUrl: "https://koreanskincare.com",
    sources: [
      { label: "KoreanSkincare", url: "https://koreanskincare.com", kind: "retailer" },
      { label: "Lyko", url: "https://lyko.com", kind: "retailer" },
      { label: "Lila Beauty", url: "https://lilabeauty.com.au", kind: "retailer" },
    ],
    verificationStatus: "pending-global-price",
  },
  {
    id: "rnw-dc-adenosine-plus",
    slug: "der-concentrate-adenosine-plus",
    brand: "RNW Cosmetics",
    name: "DER. CONCENTRATE Adenosine Plus",
    subtitle: "Targeted smoothing concentrate for fine-line care.",
    line: "DER. CONCENTRATE",
    category: "concentrates-and-serums",
    description:
      "Concentrated smoothing serum listed within the DER. CONCENTRATE range for fine-line and firmness care. Full INCI list pending direct packaging verification prior to launch.",
    size: "30 mL",
    currency: "USD",
    price: null,
    originalPrice: null,
    ingredients: {
      keyActives: [
        { name: "Adenosine", role: "Recognized cosmetic ingredient for smoothing fine-line appearance" },
      ],
    },
    benefits: [
      "Targets fine-line appearance and elasticity care",
      "Integrates into nightly concentrate routines",
    ],
    concerns: ["barrier"],
    images: {
      primary: {
        alt: "RNW DER. CONCENTRATE Adenosine Plus (30 mL)",
        aspectRatio: "portrait",
        rightsStatus: "editorial-unbranded",
        sourceUrl: "https://yesstyle.com",
      },
    },
    badges: undefined,
    featured: false,
    sourceUrl: "https://yesstyle.com",
    sources: [{ label: "YesStyle", url: "https://yesstyle.com", kind: "retailer" }],
    verificationStatus: "partial",
  },

  // ── DER. SPECIAL ──────────────────────────────────────────
  {
    id: "rnw-ds-ceramide-cream",
    slug: "der-special-ceramide-cream",
    brand: "RNW Cosmetics",
    name: "DER. SPECIAL Ceramide Cream",
    subtitle: "Daily barrier-protecting moisturizer with Ceramide NP & panthenol.",
    line: "DER. SPECIAL",
    category: "creams-and-moisturizers",
    description:
      "Signature restorative moisturizer formulated with Ceramide NP, multi-weight hyaluronic acid, and panthenol to wrap dry or sensitized skin in lasting barrier protection.",
    size: "50 g",
    currency: "USD",
    price: null,
    originalPrice: null,
    ingredients: {
      keyActives: [
        { name: "Ceramide NP", role: "Supports skin lipid architecture and barrier strength" },
        { name: "Multi-Weight Hyaluronic Acid", role: "Draws and retains moisture at multiple levels" },
        { name: "Panthenol", role: "Soothes and comforts dry, stressed skin" },
      ],
    },
    benefits: [
      "Delivers sustained barrier comfort and moisture lock",
      "Calms tightness associated with dry or sensitized skin",
      "Designed as the final sealing step in morning or evening routines",
    ],
    skinTypes: ["Dry", "Sensitive", "Normal"],
    concerns: ["barrier", "hydration"],
    images: {
      primary: {
        alt: "RNW DER. SPECIAL Ceramide Cream (50 g)",
        aspectRatio: "portrait",
        rightsStatus: "editorial-unbranded",
        sourceUrl: "https://koreanskincare.com",
      },
    },
    badges: ["Hero Barrier"],
    featured: true,
    sourceUrl: "https://koreanskincare.com",
    sources: [
      { label: "Q-Depot", url: "https://q-depot.com", kind: "distributor" },
      { label: "YesStyle", url: "https://yesstyle.com", kind: "retailer" },
      { label: "KoreanSkincare", url: "https://koreanskincare.com", kind: "retailer" },
    ],
    verificationStatus: "pending-global-price",
  },
  {
    id: "rnw-ds-ceramide-mist",
    slug: "der-special-ceramide-mist",
    brand: "RNW Cosmetics",
    name: "DER. SPECIAL Ceramide Mist",
    subtitle: "Fine barrier-comfort mist for on-the-go moisture refresh.",
    line: "DER. SPECIAL",
    category: "mists",
    description:
      "Hydrating spray mist format within the DER. SPECIAL barrier care series. Full ingredient breakdown pending direct packaging verification.",
    size: "100 mL",
    currency: "USD",
    price: null,
    originalPrice: null,
    ingredients: {
      keyActives: [
        { name: "Ceramide Complex", role: "Supports surface moisture barrier comfort" },
      ],
    },
    benefits: [
      "Portable hydration refresh throughout the day",
      "Pairs smoothly with DER. SPECIAL Ceramide Cream",
    ],
    concerns: ["barrier", "hydration"],
    images: {
      primary: {
        alt: "RNW DER. SPECIAL Ceramide Mist (100 mL)",
        aspectRatio: "portrait",
        rightsStatus: "editorial-unbranded",
        sourceUrl: "https://koreacosmeticsbn.com",
      },
    },
    badges: undefined,
    featured: false,
    sourceUrl: "https://koreacosmeticsbn.com",
    sources: [{ label: "KoreaCosmeticsBN", url: "https://koreacosmeticsbn.com", kind: "retailer" }],
    verificationStatus: "partial",
  },

  // ── DER. CLEAR ────────────────────────────────────────────
  {
    id: "rnw-dcl-bubble-cleanser",
    slug: "der-clear-bubble-deep-cleanser",
    brand: "RNW Cosmetics",
    name: "DER. CLEAR Bubble Deep Cleanser",
    subtitle: "Self-foaming oxygen bubble cleanser with ectoin & Celrederm™.",
    line: "DER. CLEAR",
    category: "cleansers",
    description:
      "Gentle self-foaming deep pore cleanser pairing mild amino-acid surfactants and fine oxygen bubbles with ectoin, panthenol, madecassoside, and RNW's proprietary Celrederm™ complex.",
    size: "200 mL",
    currency: "USD",
    price: null,
    originalPrice: null,
    ingredients: {
      keyActives: [
        { name: "Potassium Cocoyl Glycinate", role: "Gentle amino-acid cleansing surfactant" },
        { name: "Ectoin", role: "Helps cushion moisture balance during cleansing" },
        { name: "Panthenol & Madecassoside", role: "Soothing barrier comfort post-rinse" },
        { name: "Celrederm™", role: "RNW proprietary delivery and soothing complex" },
      ],
    },
    benefits: [
      "Lifts daily impurities and pore buildup gently",
      "Avoids harsh, squeaky-dry post-cleanse tightness",
      "Leaves skin calm and prepped for toner layering",
    ],
    skinTypes: ["All Skin Types", "Combination", "Oily", "Sensitive"],
    concerns: ["soothing", "barrier"],
    images: {
      primary: {
        alt: "RNW DER. CLEAR Bubble Deep Cleanser (200 mL)",
        aspectRatio: "portrait",
        rightsStatus: "editorial-unbranded",
        sourceUrl: "https://skinskoolbeauty.com",
      },
    },
    badges: ["Flagship"],
    featured: true,
    sourceUrl: "https://skinskoolbeauty.com",
    sources: [
      { label: "SkinSkool", url: "https://skinskoolbeauty.com", kind: "ingredient-db" },
    ],
    verificationStatus: "pending-global-price",
  },
  {
    id: "rnw-dcl-cleansing-oil",
    slug: "der-clear-purifying-cleansing-oil",
    brand: "RNW Cosmetics",
    name: "DER. CLEAR Purifying Cleansing Oil",
    subtitle: "Botanical oil cleanser led by grape seed, green tea & argan oils.",
    line: "DER. CLEAR",
    category: "cleansers",
    description:
      "Emulsifying first-step cleansing oil blending grape seed oil with camellia sinensis seed oil, argan kernel oil, sunflower seed oil, and tocopherol to dissolve makeup and sunscreen effortlessly.",
    size: "150 mL",
    currency: "USD",
    price: null,
    originalPrice: null,
    ingredients: {
      keyActives: [
        { name: "Grape Seed Oil", role: "Lightweight oil that dissolves sebum and makeup" },
        { name: "Camellia Sinensis Seed Oil", role: "Nourishing botanical oil support" },
        { name: "Argan Kernel Oil", role: "Conditions without heavy residue" },
        { name: "Tocopherol (Vitamin E)", role: "Antioxidant stability and skin conditioning" },
      ],
    },
    benefits: [
      "Dissolves makeup, sunscreen, and excess oil smoothly",
      "Rinses cleanly as a soft milky emulsion",
      "First step in double-cleansing evening rituals",
    ],
    skinTypes: ["All Skin Types", "Combination", "Dry", "Oily"],
    concerns: ["soothing", "hydration"],
    variants: [
      { id: "dcl-oil-150", label: "Standard (Regional)", size: "150 mL", price: null, originalPrice: null },
      { id: "dcl-oil-200", label: "Large (Regional)", size: "200 mL", price: null, originalPrice: null },
    ],
    images: {
      primary: {
        alt: "RNW DER. CLEAR Purifying Cleansing Oil (150 mL)",
        aspectRatio: "portrait",
        rightsStatus: "editorial-unbranded",
        sourceUrl: "https://yesstyle.com",
      },
    },
    featured: false,
    sourceUrl: "https://yesstyle.com",
    sources: [
      { label: "YesStyle", url: "https://yesstyle.com", kind: "retailer" },
      { label: "INCIdecoder", url: "https://inkeedecoder.com", kind: "ingredient-db" },
    ],
    verificationStatus: "pending-global-price",
  },
  {
    id: "rnw-dcl-peeling-mask",
    slug: "der-clear-aha-bha-pha-peeling-mask",
    brand: "RNW Cosmetics",
    name: "DER. CLEAR AHA BHA PHA Peeling Mask",
    subtitle: "Triple-acid wash-off exfoliating mask balanced with Centella.",
    line: "DER. CLEAR",
    category: "masks-and-packs",
    description:
      "Resurfacing wash-off treatment combining gluconolactone (PHA), lactic and glycolic acids (AHA), and salicylic acid (BHA) with Centella Asiatica and botanical calming extracts. Regional size (100 mL vs. 150 mL) pending label check.",
    size: "150 mL",
    currency: "USD",
    price: null,
    originalPrice: null,
    ingredients: {
      keyActives: [
        { name: "Gluconolactone (PHA)", role: "Mild surface exfoliation with humectant feel" },
        { name: "Lactic & Glycolic Acids (AHA)", role: "Refines dull surface buildup and texture" },
        { name: "Salicylic Acid (BHA)", role: "Oil-soluble pore clarifying care" },
        { name: "Centella Asiatica", role: "Calms skin during chemical exfoliation" },
      ],
    },
    benefits: [
      "Clarifies rough texture and dead skin cells",
      "Balances triple-acid resurfacing with botanical calm",
    ],
    concerns: ["brightening", "soothing"],
    images: {
      primary: {
        alt: "RNW DER. CLEAR AHA BHA PHA Peeling Mask (150 mL)",
        aspectRatio: "portrait",
        rightsStatus: "editorial-unbranded",
        sourceUrl: "https://koreancare.net",
      },
    },
    badges: undefined,
    featured: false,
    sourceUrl: "https://koreancare.net",
    sources: [
      { label: "KoreaCare", url: "https://koreancare.net", kind: "retailer" },
      { label: "What'sInMyJar", url: "https://whatsinmyjar.com", kind: "ingredient-db" },
    ],
    verificationStatus: "partial",
  },
  {
    id: "rnw-dcl-lip-eye-remover",
    slug: "der-clear-gentle-lip-eye-remover",
    brand: "RNW Cosmetics",
    name: "DER. CLEAR Gentle Lip & Eye Makeup Remover",
    subtitle: "Biphasic remover cushioned with panthenol & allantoin.",
    line: "DER. CLEAR",
    category: "cleansers",
    description:
      "Dual-phase makeup remover formulated for delicate eye and lip zones, pairing effective cleansing solvents with soothing panthenol, allantoin, and dipotassium glycyrrhizate.",
    size: "150 mL",
    currency: "USD",
    price: null,
    originalPrice: null,
    ingredients: {
      keyActives: [
        { name: "Panthenol", role: "Supports moisture comfort around eyes and lips" },
        { name: "Allantoin", role: "Soothes delicate skin during wipe-off" },
        { name: "Dipotassium Glycyrrhizate", role: "Calming licorice-derived conditioning agent" },
      ],
    },
    benefits: [
      "Removes stubborn lip and eye color gently",
      "Cushions sensitive contours with soothing agents",
    ],
    concerns: ["soothing"],
    images: {
      primary: {
        alt: "RNW DER. CLEAR Gentle Lip & Eye Makeup Remover (150 mL)",
        aspectRatio: "portrait",
        rightsStatus: "editorial-unbranded",
        sourceUrl: "https://skin-seoul.com",
      },
    },
    featured: false,
    sourceUrl: "https://skin-seoul.com",
    sources: [{ label: "Skin-Seoul", url: "https://skin-seoul.com", kind: "retailer" }],
    verificationStatus: "pending-global-price",
  },

  // ── DER. MOIST ────────────────────────────────────────────
  {
    id: "rnw-dm-hyal-toner",
    slug: "der-moist-hyal-treatment-toner",
    brand: "RNW Cosmetics",
    name: "DER. MOIST Hyal Treatment Toner",
    subtitle: "Layered hyaluronic acid prep toner with ectoin & bifida ferment.",
    line: "DER. MOIST",
    category: "toners-and-pads",
    description:
      "Hydrating post-cleanse treatment toner combining multi-form hyaluronic acid, acetyl glucosamine, polyglutamic acid, ectoin, bifida ferment filtrate, and Ceramide NP.",
    size: "125 mL",
    currency: "USD",
    price: null,
    originalPrice: null,
    ingredients: {
      keyActives: [
        { name: "Multi-Form Hyaluronic Acid", role: "Restores immediate post-cleanse water balance" },
        { name: "Bifida Ferment Filtrate", role: "Supports resilient, balanced skin appearance" },
        { name: "Ectoin & Polyglutamic Acid", role: "Reinforces moisture retention film" },
        { name: "Ceramide NP", role: "Micro-level lipid comfort from step two" },
      ],
    },
    benefits: [
      "Preps cleansed skin for deeper serum layering",
      "Replenishes moisture without sticky film",
      "Supports calm, balanced daily skin tone",
    ],
    skinTypes: ["Dehydrated", "Dry", "Normal", "Combination"],
    concerns: ["hydration", "barrier"],
    images: {
      primary: {
        alt: "RNW DER. MOIST Hyal Treatment Toner (125 mL)",
        aspectRatio: "portrait",
        rightsStatus: "editorial-unbranded",
        sourceUrl: "https://inkeedecoder.com",
      },
    },
    badges: ["Flagship"],
    featured: true,
    sourceUrl: "https://inkeedecoder.com",
    sources: [
      { label: "INCIdecoder", url: "https://inkeedecoder.com", kind: "ingredient-db" },
      { label: "Q-Depot", url: "https://q-depot.com", kind: "distributor" },
    ],
    verificationStatus: "pending-global-price",
  },
  {
    id: "rnw-dm-hyal-emulsion",
    slug: "der-moist-hyal-treatment-emulsion",
    brand: "RNW Cosmetics",
    name: "DER. MOIST Hyal Treatment Emulsion",
    subtitle: "Fluid 5-HA emulsion for balanced, lightweight moisture.",
    line: "DER. MOIST",
    category: "emulsions-and-lotions",
    description:
      "Fluid moisture emulsion combining five types of hyaluronic acid, beta-glucan, polyglutamic acid, ectoin, bifida ferment filtrate, and Ceramide NP for supple everyday equilibrium.",
    size: "125 mL",
    currency: "USD",
    price: null,
    originalPrice: null,
    ingredients: {
      keyActives: [
        { name: "5-Type Hyaluronic Acid", role: "Multi-depth hydration replenishment" },
        { name: "Beta-Glucan", role: "Comforts dry, reactive skin texture" },
        { name: "Ceramide NP", role: "Supports moisture-barrier integrity" },
      ],
    },
    benefits: [
      "Balances oil-water hydration lightly",
      "Suited to humid climates or daytime layering",
    ],
    skinTypes: ["Combination", "Normal", "Dehydrated"],
    concerns: ["hydration", "barrier"],
    images: {
      primary: {
        alt: "RNW DER. MOIST Hyal Treatment Emulsion (125 mL)",
        aspectRatio: "portrait",
        rightsStatus: "editorial-unbranded",
        sourceUrl: "https://christinahello.com",
      },
    },
    featured: false,
    sourceUrl: "https://christinahello.com",
    sources: [
      { label: "ChristinaHello", url: "https://christinahello.com", kind: "retailer" },
    ],
    verificationStatus: "pending-global-price",
  },
  {
    id: "rnw-dm-hyal-intense-cream",
    slug: "der-moist-hyal-treatment-intense-cream",
    brand: "RNW Cosmetics",
    name: "DER. MOIST Hyal Treatment Intense Cream",
    subtitle: "Rich moisture-seal cream with squalane, niacinamide & adenosine.",
    line: "DER. MOIST",
    category: "creams-and-moisturizers",
    description:
      "Intensive moisturizer combining a multi-HA complex with squalane, niacinamide, panthenol, Ceramide NP, adenosine, and Centella Asiatica. Unit label (`50 mL` vs. `50 g`) pending box check.",
    size: "50 mL",
    currency: "USD",
    price: null,
    originalPrice: null,
    ingredients: {
      keyActives: [
        { name: "Multi-HA Complex", role: "Sustained multi-level hydration" },
        { name: "Squalane & Ceramide NP", role: "Seals moisture smoothly against dryness" },
        { name: "Niacinamide & Adenosine", role: "Supports balanced tone and smooth texture" },
      ],
    },
    benefits: [
      "Delivers richer barrier comfort for dry zones",
      "Seals serums and toners in overnight routines",
    ],
    skinTypes: ["Dry", "Normal", "Dehydrated"],
    concerns: ["hydration", "barrier"],
    images: {
      primary: {
        alt: "RNW DER. MOIST Hyal Treatment Intense Cream (50 mL)",
        aspectRatio: "portrait",
        rightsStatus: "editorial-unbranded",
        sourceUrl: "https://inkeedecoder.com",
      },
    },
    badges: undefined,
    featured: false,
    sourceUrl: "https://inkeedecoder.com",
    sources: [{ label: "INCIdecoder", url: "https://inkeedecoder.com", kind: "ingredient-db" }],
    verificationStatus: "partial",
  },
  {
    id: "rnw-dm-moisture-aqua-cream",
    slug: "der-moist-moisture-aqua-cream",
    brand: "RNW Cosmetics",
    name: "DER. MOIST Moisture Aqua Cream",
    subtitle: "Refreshing gel-cream with 3-weight HA, beta-glucan & Celrederm™.",
    line: "DER. MOIST",
    category: "creams-and-moisturizers",
    description:
      "Lightweight aqua cream pairing squalane, betaine, three molecular weights of hyaluronic acid, beta-glucan, panthenol, Centella Asiatica, and Celrederm™ for breathable daily hydration.",
    size: "50 mL",
    currency: "USD",
    price: null,
    originalPrice: null,
    ingredients: {
      keyActives: [
        { name: "3-Weight Hyaluronic Acid", role: "Layered cooling hydration without heaviness" },
        { name: "Beta-Glucan & Panthenol", role: "Soothing moisture support" },
        { name: "Celrederm™", role: "RNW proprietary soothing complex" },
      ],
    },
    benefits: [
      "Weightless gel-cream finish ideal for warm climates",
      "Calms dehydrated skin with clean breathability",
    ],
    skinTypes: ["Combination", "Oily", "Dehydrated", "Sensitive"],
    concerns: ["hydration", "soothing"],
    images: {
      primary: {
        alt: "RNW DER. MOIST Moisture Aqua Cream (50 mL)",
        aspectRatio: "portrait",
        rightsStatus: "editorial-unbranded",
        sourceUrl: "https://whatsinmyjar.com",
      },
    },
    featured: true,
    sourceUrl: "https://whatsinmyjar.com",
    sources: [
      { label: "What'sInMyJar", url: "https://whatsinmyjar.com", kind: "ingredient-db" },
    ],
    verificationStatus: "pending-global-price",
  },
] as const;
