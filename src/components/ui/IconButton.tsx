import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  icon: ReactNode;
  active?: boolean;
};

export function IconButton({ label, icon, active, className, type = "button", ...props }: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        "focus-ring inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground shadow-soft transition duration-200 hover:-translate-y-0.5 hover:text-foreground",
        active && "border-accent/50 bg-accent/12 text-accent",
        className,
      )}
      {...props}
    >
      {icon}
    </button>
  );
}
