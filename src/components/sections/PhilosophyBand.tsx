import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion";
import { Eyebrow, Heading, Text } from "@/components/ui";

/**
 * Verified RNW Cosmetics brand pillars: Real · Natural · Wonder.
 * No unverified founding year, certifications, or marketing statistics.
 */
const PILLARS = [
  {
    index: "01",
    name: "Real",
    subtitle: "Controlled INCI Transparency",
    body: "Functional, purposeful active ingredients chosen for clear skin utility rather than inflated claims or unnecessary filler.",
  },
  {
    index: "02",
    name: "Natural",
    subtitle: "pH-Conscious Barrier Respect",
    body: "Gentle, skin-compatible formulation designed to support baseline moisture equilibrium without destabilizing the lipid barrier.",
  },
  {
    index: "03",
    name: "Wonder",
    subtitle: "Sustained Skin Resilience",
    body: "Measured, long-term comfort and hydration built through disciplined daily layering rather than temporary surface effects.",
  },
] as const;

export function PhilosophyBand() {
  return (
    <Section id="philosophy" tone="muted" spacing="default" className="border-b border-hairline">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4 space-y-4">
            <Eyebrow>Brand Philosophy</Eyebrow>
            <Heading level="h2">
              Three measured principles behind{" "}
              <em className="italic font-normal">RNW.</em>
            </Heading>
            <Text size="sm" muted className="max-w-xs">
              Originating in South Korean derm-cosmetics, RNW frames skincare
              around restraint, clarity, and daily barrier care.
            </Text>
          </Reveal>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8 lg:gap-8">
            {PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.index} delay={idx * 0.06}>
                <div className="flex h-full flex-col border-t border-hairline-strong pt-6">
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-4xl font-light leading-none text-ink">
                      {pillar.name}
                    </span>
                    <span className="tabular-specs text-[11px] text-crimson">
                      {pillar.index}
                    </span>
                  </div>
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    {pillar.subtitle}
                  </p>
                  <p className="mt-3 text-[14px] leading-[1.68] text-ink-secondary">
                    {pillar.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
