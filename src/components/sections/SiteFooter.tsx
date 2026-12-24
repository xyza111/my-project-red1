import Link from "next/link";
import { FooterShell } from "@/components/layout/FooterShell";
import { BrandMark } from "@/components/ui/BrandMark";
import { Caption, Eyebrow } from "@/components/ui/Typography";
import { siteConfig } from "@/config/site";
import { FLAGSHIP_LINES } from "@/data/lines";

export function SiteFooter() {
  return (
    <FooterShell
      brandColumn={
        <div className="space-y-5">
          <BrandMark tone="light" showSubtitle />
          <p className="max-w-xs text-[13px] leading-[1.7] text-ivory/70">
            An international skincare presentation built around{" "}
            {siteConfig.parentHouse}—focused on verified formulation
            transparency and minimalist architectural clarity.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ivory/45">
            {siteConfig.market} · {siteConfig.currencySymbol} {siteConfig.currency}
          </p>
        </div>
      }
      columns={
        <>
          <div className="space-y-3.5">
            <Eyebrow tone="ivory">Flagship Lines</Eyebrow>
            <ul className="space-y-2.5 text-[13px] text-ivory/75">
              {FLAGSHIP_LINES.map((line) => (
                <li key={line.id}>
                  <Link
                    href={`/collections/${line.slug}`}
                    className="transition-colors hover:text-ivory"
                  >
                    {line.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3.5">
            <Eyebrow tone="ivory">Explore</Eyebrow>
            <ul className="space-y-2.5 text-[13px] text-ivory/75">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3.5">
            <Eyebrow tone="ivory">Client Care</Eyebrow>
            <ul className="space-y-2.5 text-[13px] text-ivory/70">
              <li>
                <Link href="/routine" className="transition-colors hover:text-ivory">
                  Skincare Routine Guide
                </Link>
              </li>
              <li>
                <Link href="/philosophy" className="transition-colors hover:text-ivory">
                  Ingredient Directory
                </Link>
              </li>
              <li>
                <Link href="/products" className="transition-colors hover:text-ivory">
                  Availability Inquiries
                </Link>
              </li>
            </ul>
          </div>
        </>
      }
      bottomBar={
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <Caption tone="ivory">
            {siteConfig.name} · {siteConfig.parentHouse}
          </Caption>
          <Caption tone="ivory">
            {siteConfig.market} · {siteConfig.currencySymbol} {siteConfig.currency}
          </Caption>
        </div>
      }
    />
  );
}
