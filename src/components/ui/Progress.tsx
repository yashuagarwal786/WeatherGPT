import { cn } from "../../utils/cn";

type ProgressProps = {
  value: number;
  label: string;
  className?: string;
};

export function Progress({ value, label, className }: ProgressProps) {
  const safeValue = Math.max(0, Math.min(100, value));

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between gap-4 text-sm">
        <span className="font-medium text-foreground">{label}</span>
        <span className="text-muted-foreground">{safeValue}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-md bg-muted" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={safeValue}>
        <div className="h-full rounded-md bg-accent transition-all duration-300" style={{ width: `${safeValue}%` }} />
      </div>
    </div>
  );
}
