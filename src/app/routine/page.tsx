import type { Metadata } from "next";
import { RoutineBuilder, SiteFooter, SiteHeader } from "@/components/sections";
import { getAllProducts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Routine Builder",
  description:
    "Assemble a personalized three-step RNW Cosmetics skincare routine by skin type and primary concern, drawn strictly from verified formulations.",
  openGraph: {
    type: "website",
    title: "Routine Builder | RED1",
    description:
      "Select your skin type and primary concern to build a verified Cleanser, Concentrate, and Moisturizer pairing.",
    images: ["/images/hero-vessel.jpg"],
  },
};

export default function RoutinePage() {
  const products = getAllProducts();

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <SiteHeader />
      <main className="flex-1">
        <RoutineBuilder products={products} />
      </main>
      <SiteFooter />
    </div>
  );
}

