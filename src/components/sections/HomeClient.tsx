"use client";

import { useState } from "react";
import { FormulationDrawer } from "@/components/ui";
import type { CollectionLine, Product, ProductLine } from "@/types/product";
import { CollectionIndex } from "./CollectionIndex";
import { FeaturedFormulations } from "./FeaturedFormulations";
import { RoutineDiscovery } from "./RoutineDiscovery";

export interface HomeClientProps {
  lines: readonly CollectionLine[];
  products: readonly Product[];
}

/**
 * Thin interactive coordinator for the RED1 homepage.
 * Keeps `src/app/page.tsx` as a fast Server Component while powering shared
 * line filtering and the Formulation Quick-View Drawer.
 */
export function HomeClient({ lines, products }: HomeClientProps) {
  const [activeLine, setActiveLine] = useState<ProductLine | "ALL">("ALL");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  return (
    <>
      <CollectionIndex
        lines={lines}
        activeLine={activeLine}
        onSelectLine={(line) => setActiveLine(line)}
      />

      <FeaturedFormulations
        lines={lines}
        products={products}
        activeLine={activeLine}
        onChangeLine={setActiveLine}
        onInspectProduct={setActiveProduct}
      />

      <RoutineDiscovery
        products={products}
        onInspectProduct={setActiveProduct}
      />

      <FormulationDrawer
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </>
  );
}
