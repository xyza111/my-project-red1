import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { Reveal } from "@/components/motion";
import {
  IngredientIndex,
  PhilosophyBand,
  ScienceTransparency,
  SiteFooter,
  SiteHeader,
} from "@/components/sections";
import { Button, Eyebrow, Heading, Text } from "@/components/ui";
import { getAllProducts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Philosophy & Ingredient Index",
  description:
    "Explore RED1 and RNW Cosmetics' verified derm-cosmetic philosophy (Real, Natural, Wonder) alongside an interactive directory of documented active ingredients.",
  openGraph: {
    type: "website",
    title: "Philosophy & Ingredient Index | RED1",
    description:
      "RNW Cosmetics' verified principles and source-linked active ingredient directory.",
    images: ["/images/mood-texture.jpg"],
  },
};

export default function PhilosophyPage() {
  const products = getAllProducts();

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <SiteHeader />

      <main className="flex-1">
        {/* Editorial Intro */}
        <Section tone="canvas" spacing="compact" className="border-b border-hairline">
          <Container>
            <nav
              aria-label="Breadcrumb"
              className="mb-8 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
            >
              <Link href="/" className="transition-colors hover:text-ink">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">Philosophy</span>
            </nav>

            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal immediate className="space-y-6 lg:col-span-7">
                <Eyebrow tone="crimson">
                  RED1 · Brand Philosophy
                </Eyebrow>
                <Heading level="display">
                  Measured science over{" "}
                  <em className="italic font-normal">transient</em> noise.
                </Heading>
                <Text size="lead" muted className="max-w-xl">
                  Built around South Korean derm-cosmetic house RNW Cosmetics,
                  RED1 centers on ingredient transparency, skin-barrier
                  compatibility, and calm daily formulation clarity.
                </Text>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a href="#ingredients">
                    <Button variant="primary" size="md">
                      Browse Ingredient Index
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </Button>
                  </a>
                  <Link href="/routine">
                    <Button variant="secondary" size="md">
                      Routine Builder
                    </Button>
                  </Link>
                </div>
              </Reveal>

              <Reveal immediate delay={0.1} className="lg:col-span-5">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[4px] border border-hairline bg-surface-muted shadow-[var(--shadow-pedestal)]">
                  <Image
                    src="/images/mood-texture.jpg"
                    alt="Translucent serum texture resting on matte warm ivory stone"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </Container>
        </Section>

        <PhilosophyBand />

        <IngredientIndex products={products} />

        <ScienceTransparency />
      </main>

      <SiteFooter />
    </div>
  );
}

