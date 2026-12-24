import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface ProductCardFrameProps
  extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Studio media slot rendered inside a consistent 4:5 portrait frame. */
  media: ReactNode;
  /** Optional top-left micro badge slot (max 1–2 concise items). */
  badge?: ReactNode;
  /** Optional top-right action slot (e.g. wishlist or quick-view icon). */
  quickAction?: ReactNode;
  /** Left meta label (e.g. line or category). */
  eyebrow?: ReactNode;
  /** Right tabular meta label (e.g. volume or index). */
  meta?: ReactNode;
  /** Product title (styled in editorial display serif). */
  title: ReactNode;
  /** Concise 1–2 line subtitle. */
  subtitle?: ReactNode;
  /** Footer baseline left slot (e.g. price or status). */
  footerLeft?: ReactNode;
  /** Footer baseline right slot (e.g. directional link/action). */
  footerRight?: ReactNode;
}

/**
 * Architectural product card shell establishing the RED1 visual standard.
 * Accepts arbitrary slots so no mock product data is embedded in the component.
 */
export function ProductCardFrame({
  media,
  badge,
  quickAction,
  eyebrow,
  meta,
  title,
  subtitle,
  footerLeft,
  footerRight,
  className,
  ...props
}: ProductCardFrameProps) {
  return (
    <article
      className={cn("group flex h-full flex-col", className)}
      {...props}
    >
      {/* 4:5 Portrait Media Stage */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] border border-hairline bg-surface-muted transition-colors duration-300 group-hover:border-hairline-strong">
        <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
          {media}
        </div>

        {badge && (
          <div className="pointer-events-none absolute top-3.5 left-3.5 z-10">
            {badge}
          </div>
        )}

        {quickAction && (
          <div className="absolute top-3 right-3 z-10 opacity-100 transition-opacity duration-200 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
            {quickAction}
          </div>
        )}
      </div>

      {/* Metadata & Typography */}
      <div className="mt-4 flex flex-1 flex-col">
        {(eyebrow || meta) && (
          <div className="flex items-center justify-between gap-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              {eyebrow}
            </div>
            {meta && (
              <div className="tabular-specs text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                {meta}
              </div>
            )}
          </div>
        )}

        <h3 className="mt-2 font-display text-[22px] font-normal leading-[1.2] tracking-[-0.01em] text-ink">
          {title}
        </h3>

        {subtitle && (
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.55] text-ink-secondary">
            {subtitle}
          </p>
        )}

        {(footerLeft || footerRight) && (
          <div className="mt-auto pt-4">
            <div className="flex items-center justify-between gap-4 border-t border-hairline pt-3.5">
              <div className="tabular-specs text-[12px] text-ink">{footerLeft}</div>
              <div className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-ink-secondary transition-colors duration-200 group-hover:text-crimson">
                {footerRight}
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
