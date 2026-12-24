import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Menu, Plus, Search, ShoppingBag } from "lucide-react";
import { Container, FooterShell, HeaderShell, Section } from "@/components/layout";
import { ProductStage3D, Reveal } from "@/components/motion";
import {
  Badge,
  BrandMark,
  Button,
  Caption,
  Divider,
  Eyebrow,
  Heading,
  ProductCardFrame,
  Text,
} from "@/components/ui";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Design System",
  description:
    "RED1 Stage 02 visual identity, color tokens, typography scale, component standards, and 3D-inspired product stage specification.",
};

const PRIMARY_PALETTE = [
  { name: "Canvas", hex: "#F8F6F2", role: "Primary backdrop", cls: "bg-canvas border-hairline" },
  { name: "Surface", hex: "#FFFFFF", role: "Elevated frames", cls: "bg-surface border-hairline" },
  { name: "Stone Mist", hex: "#EFECE6", role: "Tonal bands", cls: "bg-surface-muted border-hairline" },
  { name: "Linen", hex: "#E5E0D8", role: "Recessed fill", cls: "bg-linen border-hairline" },
  { name: "Obsidian", hex: "#191816", role: "Dark panels", cls: "bg-obsidian border-obsidian" },
  { name: "Crimson Seal", hex: "#9E1B24", role: "Signature mark", cls: "bg-crimson border-crimson" },
] as const;

const SECONDARY_PALETTE = [
  { name: "Botanical Sage", hex: "#3A5A4B", softHex: "#E3EAE6", role: "Calm / barrier tone", bg: "bg-sage-soft", dot: "bg-sage" },
  { name: "Glacier Blue", hex: "#405A70", softHex: "#E2E9EF", role: "Hydration / info tone", bg: "bg-slate-soft", dot: "bg-slate" },
  { name: "Warm Chalk", hex: "#735C36", softHex: "#EFEAE0", role: "Clear / caution tone", bg: "bg-ochre-soft", dot: "bg-ochre" },
  { name: "Rose Mist", hex: "#7E3B42", softHex: "#EFE3E4", role: "Tone / soft accent", bg: "bg-rose-soft", dot: "bg-rose" },
] as const;

const CARD_ANATOMY_SLOTS = [
  {
    index: "SLOT 01",
    eyebrow: "LINE CODE",
    meta: "META",
    title: "Editorial Card Title",
    subtitle: "Consistent 4:5 studio frame with hairline border, hover image scale, and pinned action baseline.",
    footerLeft: "Value Slot",
    footerRight: "View Detail",
    badge: "Frame Spec",
  },
  {
    index: "SLOT 02",
    eyebrow: "LINE CODE",
    meta: "META",
    title: "Elevated Title Specimen",
    subtitle: "No fabricated product names, prices, or SKU values are embedded in this reusable shell.",
    footerLeft: "Value Slot",
    footerRight: "View Detail",
    badge: "Hover State",
  },
  {
    index: "SLOT 03",
    eyebrow: "LINE CODE",
    meta: "META",
    title: "Grid Alignment Specimen",
    subtitle: "Hairline bottom rules align horizontally across uneven subtitle lengths within the same row.",
    footerLeft: "Value Slot",
    footerRight: "View Detail",
    badge: "Responsive",
  },
] as const;

export default function DesignSystemPage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      {/* Live preview of the HeaderShell primitive */}
      <HeaderShell
        sticky
        leftSlot={
          <>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink-secondary transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
              Foundation
            </Link>
            <a
              href="#palette"
              className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink-secondary transition-colors hover:text-ink"
            >
              Palette
            </a>
            <a
              href="#typography"
              className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink-secondary transition-colors hover:text-ink"
            >
              Type
            </a>
            <a
              href="#components"
              className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink-secondary transition-colors hover:text-ink"
            >
              System
            </a>
          </>
        }
        brandSlot={<BrandMark showSubtitle />}
        rightSlot={
          <>
            <Badge variant="crimson" className="hidden sm:inline-flex">
              Stage 02 · System
            </Badge>
            <button
              type="button"
              aria-label="Search preview"
              className="flex h-10 w-10 items-center justify-center rounded-[2px] text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink"
            >
              <Search className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label="Bag preview"
              className="flex h-10 w-10 items-center justify-center rounded-[2px] text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink"
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label="Menu preview"
              className="flex h-10 w-10 items-center justify-center rounded-[2px] text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink lg:hidden"
            >
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </>
        }
      />

      <main className="flex-1">
        {/* Intro + Interactive 3D-Inspired Pedestal Demo */}
        <Section spacing="default">
          <Container>
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal immediate className="space-y-6 lg:col-span-7">
                <Eyebrow tone="crimson">
                  Stage 02 — Brand Identity &amp; Living System
                </Eyebrow>
                <Heading level="display">
                  Clinical clarity, <em className="italic">warm</em> gallery
                  restraint.
                </Heading>
                <Text size="lead" muted className="max-w-xl">
                  This reference sheet previews the complete RED1 token layer,
                  typography scale, button states, card framing rules, header
                  and footer shells, and GPU-composited 3D product stage — all
                  without placeholder product data.
                </Text>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Button variant="primary">
                    Primary Control
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Button>
                  <Button variant="crimson">Crimson Accent</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="ghost">Ghost</Button>
                </div>
              </Reveal>

              <Reveal immediate delay={0.1} className="lg:col-span-5">
                <ProductStage3D className="mx-auto max-w-sm py-4">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] border border-hairline bg-surface shadow-[var(--shadow-pedestal)]">
                    {/* Neutral architectural vessel silhouette — no fake product label */}
                    <div className="flex h-full flex-col items-center justify-center p-10">
                      <div className="relative flex flex-col items-center">
                        <div className="h-10 w-8 rounded-t-[2px] border border-ink/20 bg-obsidian" />
                        <div className="h-3 w-12 border-x border-ink/20 bg-surface-muted" />
                        <div className="flex h-44 w-24 flex-col items-center justify-center rounded-[3px] border border-hairline-strong bg-gradient-to-b from-canvas via-surface to-surface-muted shadow-[var(--shadow-card)]">
                          <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
                          <span className="mt-3 font-mono text-[9px] uppercase tracking-[0.22em] text-ink-muted">
                            Stage 3D
                          </span>
                          <span className="mt-1 font-mono text-[8px] uppercase tracking-[0.16em] text-ink-muted/70">
                            ±5° Tilt
                          </span>
                        </div>
                      </div>
                      <Caption className="mt-8">
                        Move pointer to preview subtle perspective tilt
                      </Caption>
                    </div>
                  </div>
                </ProductStage3D>
              </Reveal>
            </div>
          </Container>
        </Section>

        <Container>
          <Divider label="01 · Color Architecture" />
        </Container>

        {/* Color System */}
        <Section id="palette" spacing="compact">
          <Container className="space-y-10">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {PRIMARY_PALETTE.map((token, idx) => (
                <Reveal key={token.name} delay={idx * 0.04}>
                  <div className="space-y-3">
                    <div
                      className={`aspect-[4/3] w-full rounded-[2px] border ${token.cls}`}
                    />
                    <div className="space-y-0.5">
                      <p className="text-[13px] font-medium text-ink">
                        {token.name}
                      </p>
                      <Caption tone="muted" className="block">
                        {token.hex}
                      </Caption>
                      <p className="text-[11px] text-ink-secondary">
                        {token.role}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SECONDARY_PALETTE.map((tone, idx) => (
                <Reveal key={tone.name} delay={idx * 0.04}>
                  <div
                    className={`flex items-center justify-between rounded-[2px] border border-hairline p-4 ${tone.bg}`}
                  >
                    <div className="space-y-1">
                      <p className="text-[13px] font-medium text-ink">
                        {tone.name}
                      </p>
                      <Caption className="block">
                        {tone.softHex} / {tone.hex}
                      </Caption>
                      <p className="text-[11px] text-ink-secondary">
                        {tone.role}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`h-5 w-5 rounded-full ${tone.dot}`}
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>

        {/* Typography Hierarchy */}
        <Section
          id="typography"
          tone="surface"
          spacing="default"
          className="border-y border-hairline"
        >
          <Container className="space-y-10">
            <div className="space-y-2">
              <Eyebrow>02 · Typography Scale</Eyebrow>
              <Heading level="h2">
                Three-voice hierarchy for editorial calm &amp; precision
              </Heading>
            </div>

            <div className="divide-y divide-hairline">
              <div className="grid gap-3 py-6 md:grid-cols-[12rem_1fr] md:items-baseline">
                <Caption>Display · clamp</Caption>
                <Heading level="display" as="p">
                  Real, Natural, Wonder
                </Heading>
              </div>
              <div className="grid gap-3 py-6 md:grid-cols-[12rem_1fr] md:items-baseline">
                <Caption>H1 · Cormorant</Caption>
                <Heading level="h1" as="p">
                  Derm-Cosmetic Editorial Heading
                </Heading>
              </div>
              <div className="grid gap-3 py-6 md:grid-cols-[12rem_1fr] md:items-baseline">
                <Caption>H2 · Cormorant</Caption>
                <Heading level="h2" as="p">
                  Section Title Specimen
                </Heading>
              </div>
              <div className="grid gap-3 py-6 md:grid-cols-[12rem_1fr] md:items-baseline">
                <Caption>H3 · Cormorant</Caption>
                <Heading level="h3" as="p">
                  Product &amp; Collection Heading
                </Heading>
              </div>
              <div className="grid gap-3 py-6 md:grid-cols-[12rem_1fr] md:items-baseline">
                <Caption>H4 · Manrope</Caption>
                <Heading level="h4" as="p">
                  Structured Group Heading
                </Heading>
              </div>
              <div className="grid gap-3 py-6 md:grid-cols-[12rem_1fr] md:items-baseline">
                <Caption>Body · Manrope</Caption>
                <Text muted className="max-w-2xl">
                  Generous line height (1.7), warm obsidian ink, and capped line
                  measures keep editorial copy comfortable across desktop, tablet,
                  and mobile viewports.
                </Text>
              </div>
              <div className="grid gap-3 py-6 md:grid-cols-[12rem_1fr] md:items-baseline">
                <Caption>Mono · IBM Plex</Caption>
                <Eyebrow>
                  Technical labels, indices &amp; tabular specs · 01 / 04
                </Eyebrow>
              </div>
            </div>
          </Container>
        </Section>

        {/* Product Card Standard & Badges */}
        <Section id="components" spacing="default">
          <Container className="space-y-12">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <Eyebrow>03 · Product Card Anatomy</Eyebrow>
                <Heading level="h2">
                  Architectural 4:5 frame standard
                </Heading>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">Outline</Badge>
                <Badge variant="neutral">Neutral</Badge>
                <Badge variant="crimson">Crimson</Badge>
                <Badge variant="obsidian">Obsidian</Badge>
              </div>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {CARD_ANATOMY_SLOTS.map((slot, idx) => (
                <Reveal key={slot.index} delay={idx * 0.06}>
                  <ProductCardFrame
                    media={
                      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                        <span className="h-1.5 w-1.5 rounded-full bg-crimson/70" />
                        <Caption className="mt-3">{slot.index}</Caption>
                        <Text size="sm" muted className="mt-1.5 max-w-[14rem]">
                          4:5 studio media frame ready for verified imagery
                        </Text>
                      </div>
                    }
                    badge={<Badge variant="outline">{slot.badge}</Badge>}
                    quickAction={
                      <button
                        type="button"
                        aria-label={`Quick action slot for ${slot.index}`}
                        className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-hairline bg-surface text-ink transition-colors hover:border-ink"
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                    }
                    eyebrow={slot.eyebrow}
                    meta={slot.meta}
                    title={slot.title}
                    subtitle={slot.subtitle}
                    footerLeft={slot.footerLeft}
                    footerRight={
                      <span className="inline-flex items-center gap-1">
                        {slot.footerRight}
                        <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
                      </span>
                    }
                  />
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>
      </main>

      {/* Live preview of the FooterShell primitive */}
      <FooterShell
        brandColumn={
          <div className="space-y-4">
            <BrandMark tone="light" showSubtitle />
            <p className="max-w-xs text-[13px] leading-relaxed text-ivory/65">
              Design system preview for {siteConfig.name}, referencing{" "}
              {siteConfig.parentHouse}. Verified catalog and business details
              will populate Stage 03.
            </p>
          </div>
        }
        columns={
          <>
            <div className="space-y-3">
              <Eyebrow tone="ivory">System</Eyebrow>
              <ul className="space-y-2 text-[13px] text-ivory/75">
                <li>
                  <a href="#palette" className="hover:text-ivory">
                    Color Tokens
                  </a>
                </li>
                <li>
                  <a href="#typography" className="hover:text-ivory">
                    Typography Scale
                  </a>
                </li>
                <li>
                  <a href="#components" className="hover:text-ivory">
                    Card Standard
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <Eyebrow tone="ivory">Routes</Eyebrow>
              <ul className="space-y-2 text-[13px] text-ivory/75">
                <li>
                  <Link href="/" className="hover:text-ivory">
                    Foundation Sheet
                  </Link>
                </li>
                <li>
                  <span className="text-ivory/45">Catalog (Stage 03)</span>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <Eyebrow tone="ivory">Status</Eyebrow>
              <p className="text-[13px] leading-relaxed text-ivory/65">
                Stage 02 complete. Awaiting official content and imagery
                confirmation.
              </p>
            </div>
          </>
        }
        bottomBar={
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <Caption tone="ivory">
              RED1 · Visual Design System Reference
            </Caption>
            <Button variant="inverse" size="sm">
              Stage 02 Active
            </Button>
          </div>
        }
      />
    </div>
  );
}
