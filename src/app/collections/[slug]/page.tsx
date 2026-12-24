import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  CollectionView,
  SiteFooter,
  SiteHeader,
} from "@/components/sections";
import {
  getFlagshipLines,
  getLineBySlug,
  getProductsByLine,
} from "@/lib/catalog";

export async function generateStaticParams() {
  return getFlagshipLines().map((line) => ({
    slug: line.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const line = getLineBySlug(slug);
  if (!line) {
    return { title: "Collection Not Found" };
  }

  return {
    title: `${line.name} Collection`,
    description: line.summary,
    openGraph: {
      type: "website",
      title: `${line.name} Collection | RED1`,
      description: line.summary,
      images: ["/images/hero-vessel.jpg"],
    },
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const line = getLineBySlug(slug);

  if (!line) {
    notFound();
  }

  const allLines = getFlagshipLines();
  const products = getProductsByLine(line.id);

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <SiteHeader />
      <main className="flex-1">
        <CollectionView line={line} allLines={allLines} products={products} />
      </main>
      <SiteFooter />
    </div>
  );
}
