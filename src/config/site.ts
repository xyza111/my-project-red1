export const siteConfig = {
  name: "RED1",
  parentHouse: "RNW Cosmetics",
  tagline: "Clinical Formulation & Contemporary Skincare",
  description:
    "RED1 is an international contemporary skincare and cosmetics experience shaped around RNW Cosmetics and its precision-formulated product ecosystem.",
  market: "International",
  locale: "en-US",
  currency: "USD",
  currencySymbol: "$",
  nav: [
    { label: "Catalogue", href: "/products" },
    { label: "Collections", href: "/#collections" },
    { label: "Routine", href: "/routine" },
    { label: "Philosophy", href: "/philosophy" },
  ],
  /**
   * TODO: Replace with verified business & legal details prior to commercial launch.
   * Keep null / explicitly marked pending — never invent addresses, phone numbers, or founding years.
   */
  legalPlaceholders: {
    contactEmail: null as string | null,
    shippingPolicy: "Global shipping & returns — pending confirmation",
    privacyPolicy: "Privacy & terms — pending publication",
    businessAddress: null as string | null,
  },
} as const;

export type SiteConfig = typeof siteConfig;
