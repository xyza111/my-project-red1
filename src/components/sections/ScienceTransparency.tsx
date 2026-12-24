import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion";
import { Caption, Eyebrow, Heading } from "@/components/ui";

const STANDARDS = [
  {
    index: "01",
    label: "Proprietary Complex",
    value: "Celrederm™",
    detail:
      "RNW's referenced delivery and soothing complex featured across core cleanser and hydration formulations.",
  },
  {
    index: "02",
    label: "Barrier-First Approach",
    value: "pH-Conscious Formulation",
    detail:
      "Designed to work alongside natural moisture lipids rather than over-stripping or masking sensitivity.",
  },
  {
    index: "03",
    label: "Ingredient Clarity",
    value: "Transparent Actives",
    detail:
      "Key actives and formulation roles are presented plainly so every routine step has a clear skin purpose.",
  },
  {
    index: "04",
    label: "Global Edition",
    value: "International · USD",
    detail:
      "Curated for an international audience with direct availability inquiries across all four flagship RNW lines.",
  },
] as const;

export function ScienceTransparency() {
  return (
    <Section tone="obsidian" spacing="spacious">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Texture Study — Luminous Macro Against Obsidian */}
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[4px] border border-ivory/15 bg-surface-muted shadow-[var(--shadow-pedestal)]">
              <Image
                src="/images/mood-texture.jpg"
                alt="Macro studio study of a translucent unbranded skincare serum droplet resting on matte warm ivory ceramic stone"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-obsidian/70 via-obsidian/20 to-transparent px-6 pt-12 pb-5">
                <div className="flex items-center justify-between border-t border-ivory/30 pt-3">
                  <Caption tone="ivory">Texture Study</Caption>
                  <Caption tone="ivory">RNW · RED1</Caption>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Transparency Matrix */}
          <div className="space-y-8 lg:col-span-7">
            <Reveal className="space-y-4">
              <Eyebrow tone="ivory">Ingredient Transparency &amp; Standards</Eyebrow>
              <Heading level="h1" className="text-ivory">
                Built on verified{" "}
                <em className="italic font-normal text-ivory/80">clarity,</em>{" "}
                not decoration.
              </Heading>
              <p className="max-w-xl text-[15px] leading-[1.7] text-ivory/70">
                RED1 centers every RNW formulation on calm efficacy, barrier
                respect, and honest ingredient communication—stripped of
                unnecessary ornament.
              </p>
            </Reveal>

            <div className="divide-y divide-ivory/12 border-t border-ivory/12">
              {STANDARDS.map((item, idx) => (
                <Reveal key={item.index} delay={idx * 0.05}>
                  <div className="grid gap-3 py-5 sm:grid-cols-12 sm:items-baseline">
                    <span className="tabular-specs text-[11px] text-crimson sm:col-span-1">
                      {item.index}
                    </span>
                    <div className="sm:col-span-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ivory/55">
                        {item.label}
                      </p>
                      <p className="mt-1 font-display text-[22px] font-normal text-ivory">
                        {item.value}
                      </p>
                    </div>
                    <p className="text-[13px] leading-[1.65] text-ivory/65 sm:col-span-7">
                      {item.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
