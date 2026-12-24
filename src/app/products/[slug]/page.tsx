import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ProductDetailView,
  SiteFooter,
  SiteHeader,
} from "@/components/sections";
import {
  getAllProducts,
  getLineById,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/catalog";

export async function generateStaticParams() {
  return getAllProducts().map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Formulation Not Found" };
  }

  return {
    title: product.name,
    description: product.subtitle,
    openGraph: {
      type: "article",
      title: `${product.name} | RED1`,
      description: product.description,
      images: [product.images.primary.src ?? "/images/hero-vessel.jpg"],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const line = getLineById(product.line);
  const relatedProducts = getRelatedProducts(product, 3);

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <SiteHeader />
      <main className="flex-1">
        <ProductDetailView
          product={product}
          line={line}
          relatedProducts={relatedProducts}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
