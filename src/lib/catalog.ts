import { FLAGSHIP_LINES } from "@/data/lines";
import { PRODUCTS } from "@/data/products";
import type { CollectionLine, Product, ProductCategory, ProductLine } from "@/types/product";

export function getFlagshipLines(): readonly CollectionLine[] {
  return FLAGSHIP_LINES;
}

export function getAllProducts(): readonly Product[] {
  return PRODUCTS;
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((product) => product.featured);
}

export function getProductsByLine(line: ProductLine): Product[] {
  return PRODUCTS.filter((product) => product.line === line);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return PRODUCTS.filter((product) => product.category === category);
}

export function getProductsByConcern(concernId: string): Product[] {
  return PRODUCTS.filter((product) => product.concerns?.includes(concernId));
}

export function getLineBySlug(slug: string): CollectionLine | undefined {
  return FLAGSHIP_LINES.find((line) => line.slug === slug);
}

export function getLineById(id: ProductLine): CollectionLine | undefined {
  return FLAGSHIP_LINES.find((line) => line.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getLineProductCount(line: ProductLine): number {
  return PRODUCTS.filter((product) => product.line === line).length;
}

/**
 * Curated pairing suggestions for Product Detail Pages.
 * Prioritizes verified peers from the same RNW line, then fills with
 * complementary products from different routine steps.
 */
export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const sameLine = PRODUCTS.filter(
    (p) => p.id !== product.id && p.line === product.line
  );
  const complementary = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      p.line !== product.line &&
      p.category !== product.category &&
      p.featured
  );
  return [...sameLine, ...complementary].slice(0, limit);
}
