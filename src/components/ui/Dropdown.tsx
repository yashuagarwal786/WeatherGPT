import { ChevronDown } from "lucide-react";
import type { SelectHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

type DropdownProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
};

export function Dropdown({ label, className, children, ...props }: DropdownProps) {
  return (
    <label className="relative inline-flex min-w-0 items-center">
      <span className="sr-only">{label}</span>
      <select
        aria-label={label}
        className={cn(
          "focus-ring h-10 min-w-0 appearance-none rounded-lg border border-border bg-surface py-0 pl-3 pr-9 text-sm font-medium text-foreground transition hover:border-ring/50",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-muted-foreground" />
    </label>
  );
}
