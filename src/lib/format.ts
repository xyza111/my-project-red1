import { siteConfig } from "@/config/site";

const usdFormatter = new Intl.NumberFormat(siteConfig.locale, {
  style: "currency",
  currency: siteConfig.currency,
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const PRICE_PENDING_LABEL = "Price upon inquiry";

/**
 * Formats verified US Dollar (USD / $) prices safely.
 * Never invents or converts prices when `price` is null or undefined.
 */
export function formatPriceUsd(price: number | null | undefined): string {
  if (typeof price !== "number" || !Number.isFinite(price) || price <= 0) {
    return PRICE_PENDING_LABEL;
  }
  return usdFormatter.format(price);
}

/**
 * Formats a compact price label suitable for hairline card footers.
 */
export function formatCardPrice(price: number | null | undefined): string {
  if (typeof price !== "number" || !Number.isFinite(price) || price <= 0) {
    return "Upon inquiry";
  }
  return usdFormatter.format(price);
}

/**
 * Returns whether a product has a verified USD selling price.
 */
export function hasVerifiedPrice(price: number | null | undefined): price is number {
  return typeof price === "number" && Number.isFinite(price) && price > 0;
}
