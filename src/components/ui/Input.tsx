import type { InputHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export function Input({ label, id, className, ...props }: InputProps) {
  const inputId = id ?? props.name;

  return (
    <label className="block space-y-2">
      {label ? <span className="text-sm font-medium text-foreground">{label}</span> : null}
      <input
        id={inputId}
        className={cn(
          "focus-ring h-11 w-full rounded-lg border border-input bg-surface px-3 text-sm text-foreground transition placeholder:text-muted-foreground hover:border-ring/50",
          className,
        )}
        {...props}
      />
    </label>
  );
}
