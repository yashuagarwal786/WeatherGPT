import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";

type TabsProps = {
  children: ReactNode;
  className?: string;
  label: string;
};

export function Tabs({ children, className, label }: TabsProps) {
  return (
    <div className={cn("inline-flex rounded-lg border border-border bg-surface p-1 shadow-soft", className)} role="tablist" aria-label={label}>
      {children}
    </div>
  );
}

type TabProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
};

export function Tab({ active, className, type = "button", ...props }: TabProps) {
  return (
    <button
      type={type}
      role="tab"
      aria-selected={active}
      className={cn(
        "focus-ring min-h-8 rounded-md px-3 text-sm font-semibold text-muted-foreground transition hover:text-foreground",
        active && "bg-primary text-primary-foreground shadow-soft hover:text-primary-foreground",
        className,
      )}
      {...props}
    />
  );
}
