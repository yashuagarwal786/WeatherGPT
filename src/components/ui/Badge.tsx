import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

type BadgeTone = "neutral" | "accent" | "warning" | "severe" | "safe";

const tones: Record<BadgeTone, string> = {
  neutral: "border-border bg-muted text-muted-foreground",
  accent: "border-accent/30 bg-accent/12 text-accent",
  warning: "border-warning/35 bg-warning/15 text-warning",
  severe: "border-severe/35 bg-severe/12 text-severe",
  safe: "border-safe/35 bg-safe/12 text-safe",
};

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: BadgeTone;
};

export function Badge({ tone = "neutral", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex min-h-6 items-center rounded-md border px-2.5 py-1 text-xs font-semibold",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
