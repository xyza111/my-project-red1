import type { Metadata } from "next";
import {
  HeroEditorial,
  HomeClient,
  PhilosophyBand,
  ScienceTransparency,
  SiteFooter,
  SiteHeader,
} from "@/components/sections";
import { getAllProducts, getFlagshipLines } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "RED1 — Clinical Skincare & RNW Cosmetics Ecosystem",
  description:
    "Explore RED1's international presentation of RNW Cosmetics' four flagship derm-cosmetic lines—DER. CONCENTRATE, DER. SPECIAL, DER. CLEAR, and DER. MOIST.",
  openGraph: {
    type: "website",
    title: "RED1 — Clinical Skincare & RNW Cosmetics Ecosystem",
    description:
      "International editorial presentation of RNW Cosmetics' core derm-cosmetic formulations.",
    images: ["/images/hero-vessel.jpg"],
  },
};

export default function HomePage() {
  const lines = getFlagshipLines();
  const products = getAllProducts();

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <SiteHeader />

      <main className="flex-1">
        <HeroEditorial
          lineCount={lines.length}
          productCount={products.length}
        />

        <PhilosophyBand />

        <HomeClient lines={lines} products={products} />

        <ScienceTransparency />
      </main>

      <SiteFooter />
    </div>
  );
}
