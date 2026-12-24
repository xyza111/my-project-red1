"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { EASE_EDITORIAL } from "@/components/motion";
import { Red1HeroStage } from "@/components/three/Red1HeroStage";
import { Button, Eyebrow, Heading, Text } from "@/components/ui";

export interface HeroEditorialProps {
  lineCount: number;
  productCount: number;
}

export function HeroEditorial({ lineCount, productCount }: HeroEditorialProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const stageY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden border-b border-hairline bg-canvas"
    >
      <Container className="py-12 md:py-16 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          {/* Left Editorial Copy */}
          <div className="order-2 space-y-8 lg:order-1 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-crimson" />
                <Eyebrow tone="crimson">
                  RED1 · RNW Cosmetics · Global Edition
                </Eyebrow>
              </div>

              <Heading level="display" className="max-w-[14ch] text-ink">
                Clinical skincare, composed in{" "}
                <em className="italic font-normal text-crimson">calm.</em>
              </Heading>

              <Text size="lead" muted className="max-w-[46ch]">
                An editorial presentation of RNW Cosmetics&apos; core
                derm-cosmetic lines—curated for ingredient clarity, barrier
                respect, and quiet everyday discipline.
              </Text>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: EASE_EDITORIAL }}
              className="flex flex-wrap items-center gap-4"
            >
              <Link href="/products">
                <Button variant="primary" size="lg">
                  Explore Catalogue
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Button>
              </Link>
              <Link
                href="/routine"
                className="inline-flex h-[52px] items-center gap-2 border-b border-hairline-strong px-1 font-sans text-[12px] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:border-crimson hover:text-crimson"
              >
                Find Your Routine
                <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </motion.div>

            {/* Hairline Editorial Index Strip */}
            <motion.dl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.28, ease: EASE_EDITORIAL }}
              className="grid max-w-lg grid-cols-3 gap-6 border-t border-hairline pt-7"
            >
              <div>
                <dt className="tabular-specs text-[22px] font-normal leading-none text-ink">
                  0{lineCount}
                </dt>
                <dd className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Collections
                </dd>
              </div>
              <div>
                <dt className="tabular-specs text-[22px] font-normal leading-none text-ink">
                  {productCount}
                </dt>
                <dd className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Formulations
                </dd>
              </div>
              <div>
                <dt className="tabular-specs text-[22px] font-normal leading-none text-ink">
                  USD
                </dt>
                <dd className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Global Edition
                </dd>
              </div>
            </motion.dl>
          </div>

          {/* Right Interactive 3D Brand Concierge & Serum Vessel Stage */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: EASE_EDITORIAL }}
            style={prefersReducedMotion ? undefined : { y: stageY }}
            className="order-1 lg:order-2 lg:col-span-6"
          >
            <Red1HeroStage />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
