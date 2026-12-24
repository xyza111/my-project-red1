import { cn } from "@/lib/utils";

export interface DividerProps {
  label?: string;
  tone?: "light" | "dark";
  className?: string;
}

export function Divider({
  label,
  tone = "light",
  className,
}: DividerProps) {
  const lineClass = tone === "dark" ? "bg-ivory/15" : "bg-hairline";

  if (!label) {
    return <hr className={cn("h-px w-full border-0", lineClass, className)} />;
  }

  return (
    <div className={cn("flex items-center gap-4", className)}>
      <span className={cn("h-px flex-1", lineClass)} />
      <span
        className={cn(
          "font-mono text-[10px] uppercase tracking-[0.2em]",
          tone === "dark" ? "text-ivory/60" : "text-ink-muted"
        )}
      >
        {label}
      </span>
      <span className={cn("h-px flex-1", lineClass)} />
    </div>
  );
}
