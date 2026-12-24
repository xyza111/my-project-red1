import type { Metadata } from "next";
import { CatalogExplorer, SiteFooter, SiteHeader } from "@/components/sections";
import { getAllProducts, getFlagshipLines } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Catalogue",
  description:
    "Browse RED1's curated international catalogue of RNW Cosmetics formulations across DER. CONCENTRATE, DER. SPECIAL, DER. CLEAR, and DER. MOIST.",
  openGraph: {
    type: "website",
    title: "Catalogue | RED1",
    description:
      "Filter verified RNW Cosmetics formulations by line, routine step, skin focus, or active ingredient.",
    images: ["/images/hero-vessel.jpg"],
  },
};

export default function ProductsPage() {
  const lines = getFlagshipLines();
  const products = getAllProducts();

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <SiteHeader />
      <main className="flex-1">
        <CatalogExplorer lines={lines} products={products} />
      </main>
      <SiteFooter />
    </div>
  );
}
