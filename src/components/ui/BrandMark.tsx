import { cn } from "@/lib/utils";

export interface BrandMarkProps {
  tone?: "dark" | "light";
  showSubtitle?: boolean;
  className?: string;
}

/**
 * Minimal architectural wordmark for RED1.
 * Uses a restrained lacquer-crimson index mark rather than decorative icons.
 */
export function BrandMark({
  tone = "dark",
  showSubtitle = false,
  className,
}: BrandMarkProps) {
  const isLight = tone === "light";

  return (
    <div className={cn("inline-flex items-center gap-3 select-none", className)}>
      <span
        aria-hidden="true"
        className="inline-block h-2 w-2 rounded-full bg-crimson"
      />
      <div className="flex items-baseline gap-2">
        <span
          className={cn(
            "font-sans text-[15px] font-semibold tracking-[0.26em] uppercase leading-none",
            isLight ? "text-ivory" : "text-ink"
          )}
        >
          RED<span className="text-crimson">1</span>
        </span>
        {showSubtitle && (
          <span
            className={cn(
              "font-mono text-[10px] tracking-[0.18em] uppercase leading-none",
              isLight ? "text-ivory/65" : "text-ink-muted"
            )}
          >
            by RNW
          </span>
        )}
      </div>
    </div>
  );
}
