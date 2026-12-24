"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, ShoppingBag, X } from "lucide-react";
import { HeaderShell } from "@/components/layout/HeaderShell";
import { EASE_EDITORIAL } from "@/components/motion";
import { useInquiryBag } from "@/components/providers/InquiryBagContext";
import { BrandMark } from "@/components/ui/BrandMark";
import { Caption, Eyebrow } from "@/components/ui/Typography";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { totalCount, openBag } = useInquiryBag();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 18);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <HeaderShell
        sticky
        className={cn(
          "transition-colors duration-300",
          scrolled ? "bg-canvas/98 border-hairline-strong" : "bg-canvas/90 border-hairline"
        )}
        leftSlot={
          <>
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink-secondary transition-colors duration-200 hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </>
        }
        brandSlot={
          <Link href="/" aria-label="RED1 Home" className="focus-visible:outline-offset-4">
            <BrandMark showSubtitle />
          </Link>
        }
        rightSlot={
          <>
            <Caption className="hidden xl:inline-block">
              {siteConfig.market} · {siteConfig.currency}
            </Caption>
            <span
              aria-hidden="true"
              className="hidden h-3 w-px bg-hairline-strong xl:inline-block"
            />
            <button
              type="button"
              onClick={openBag}
              aria-label={`Open inquiry selection (${totalCount} items)`}
              className="relative flex h-10 items-center gap-2 rounded-[2px] border border-transparent px-2.5 text-ink transition-colors hover:border-hairline hover:bg-surface-muted cursor-pointer"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] sm:inline">
                Inquiry
              </span>
              {totalCount > 0 && (
                <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-crimson px-1 font-mono text-[9px] font-medium leading-none text-ivory tabular-nums">
                  {totalCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-transparent text-ink transition-colors hover:border-hairline hover:bg-surface-muted lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </>
        }
      />

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-obsidian/45 cursor-pointer"
            />

            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
              className="absolute top-0 right-0 flex h-full w-full max-w-xs flex-col justify-between bg-canvas p-6 shadow-[var(--shadow-pedestal)]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-hairline pb-4">
                  <BrandMark showSubtitle />
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-hairline text-ink cursor-pointer"
                  >
                    <X className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>

                <ul className="mt-8 divide-y divide-hairline">
                  {siteConfig.nav.map((item, idx) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-baseline justify-between py-4 font-display text-2xl font-light text-ink transition-colors hover:text-crimson"
                      >
                        <span>{item.label}</span>
                        <span className="tabular-specs text-[10px] text-ink-muted">
                          0{idx + 1}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-hairline pt-4">
                <Eyebrow>{siteConfig.market} · {siteConfig.currencySymbol} {siteConfig.currency}</Eyebrow>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openBag();
                  }}
                  className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-crimson cursor-pointer"
                >
                  Open Inquiry Bag ({totalCount})
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
                </button>
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
