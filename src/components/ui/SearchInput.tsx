import { Search } from "lucide-react";
import type { InputHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export function SearchInput({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="relative block w-full">
      <span className="sr-only">Search</span>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <input
        className={cn(
          "focus-ring h-11 w-full rounded-lg border border-input bg-surface pl-9 pr-3 text-sm text-foreground transition placeholder:text-muted-foreground hover:border-ring/50",
          className,
        )}
        type="search"
        {...props}
      />
    </label>
  );
}
