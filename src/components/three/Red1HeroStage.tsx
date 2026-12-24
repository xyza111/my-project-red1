"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { EASE_EDITORIAL, ProductStage3D } from "@/components/motion";
import { Caption } from "@/components/ui";

const Red1HeroScene = dynamic(() => import("./Red1HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3">
      <span className="h-2 w-2 rounded-full bg-crimson animate-pulse" />
      <Caption>Initializing Studio 3D</Caption>
    </div>
  ),
});

interface ConciergePrompt {
  id: string;
  eyebrow: string;
  message: string;
  href: string;
  cta: string;
}

const CONCIERGE_PROMPTS: readonly ConciergePrompt[] = [
  {
    id: "welcome",
    eyebrow: "RED1 Concierge",
    message: "Welcome to RED1 — Clinical Skincare",
    href: "/philosophy",
    cta: "Our Philosophy",
  },
  {
    id: "explore",
    eyebrow: "Flagship Lines",
    message: "Explore DER. CLEAR & DER. CONCENTRATE",
    href: "/products",
    cta: "Catalogue",
  },
  {
    id: "routine",
    eyebrow: "Personal Regimen",
    message: "Find Your Routine",
    href: "/routine",
    cta: "Build Routine",
  },
] as const;

export function Red1HeroStage() {
  const [promptIndex, setPromptIndex] = useState(0);
  const [interactSignal, setInteractSignal] = useState(0);
  const [webglFailed, setWebglFailed] = useState(false);

  const activePrompt = CONCIERGE_PROMPTS[promptIndex];

  function handleCycle() {
    setPromptIndex((prev) => (prev + 1) % CONCIERGE_PROMPTS.length);
    setInteractSignal((n) => n + 1);
  }

  return (
    <div className="relative mx-auto w-full max-w-[34rem]">
      {/* Studio Gallery Frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] border border-hairline bg-[radial-gradient(circle_at_50%_38%,#FFFFFF_0%,#F4F0EA_58%,#EAE4DA_100%)] shadow-[var(--shadow-pedestal)]">
        {/* Subtle hairline top index bar */}
        <div className="pointer-events-none absolute top-4 right-5 left-5 z-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
            <Caption tone="ink">RED1 Concierge</Caption>
          </div>
          <Caption>Tap to interact</Caption>
        </div>

        {/* 3D WebGL Canvas OR Graceful Photographic Fallback */}
        {webglFailed ? (
          <ProductStage3D maxTilt={4.5} className="h-full w-full">
            <div className="relative h-full w-full">
              <Image
                src="/images/hero-vessel.jpg"
                alt="Frosted glass dropper vessel resting on warm alabaster travertine"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 44vw"
                className="object-cover"
              />
            </div>
          </ProductStage3D>
        ) : (
          <div className="h-full w-full">
            <Red1HeroScene
              interactSignal={interactSignal}
              onCharacterInteract={() =>
                setPromptIndex((prev) => (prev + 1) % CONCIERGE_PROMPTS.length)
              }
              onWebGLError={() => setWebglFailed(true)}
            />
          </div>
        )}

        {/* Sleek Floating Interactive Speech Pill */}
        <div className="absolute right-4 bottom-4 left-4 z-20 sm:right-5 sm:bottom-5 sm:left-5">
          <div className="flex items-center justify-between gap-3 rounded-[2px] border border-hairline-strong/85 bg-canvas/94 px-4 py-3 shadow-[var(--shadow-card)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePrompt.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                className="min-w-0 flex-1"
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-crimson">
                  {activePrompt.eyebrow}
                </p>
                <p className="mt-0.5 truncate text-[13px] font-medium text-ink">
                  {activePrompt.message}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex shrink-0 items-center gap-2">
              <Link
                href={activePrompt.href}
                className="inline-flex h-8 items-center gap-1 rounded-[2px] bg-obsidian px-3 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-crimson"
              >
                <span>{activePrompt.cta}</span>
                <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
              </Link>
              <button
                type="button"
                onClick={handleCycle}
                aria-label="Cycle concierge greeting and wave"
                title="Wave & next message"
                className="flex h-8 w-8 items-center justify-center rounded-[2px] border border-hairline-strong bg-surface text-ink-secondary transition-colors hover:border-ink hover:text-crimson cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>
          </div>

          {/* Minimal indicator dots */}
          <div className="mt-2.5 flex items-center justify-center gap-1.5">
            {CONCIERGE_PROMPTS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setPromptIndex(idx);
                  setInteractSignal((n) => n + 1);
                }}
                aria-label={`Show message: ${item.message}`}
                className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === promptIndex
                    ? "w-5 bg-crimson"
                    : "w-1.5 bg-ink/20 hover:bg-ink/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
