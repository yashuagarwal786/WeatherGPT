import { Cloud } from "lucide-react";
import { Link } from "react-router-dom";

export function Logo() {
  return (
    <Link to="/dashboard" className="focus-ring flex min-w-0 items-center gap-3 rounded-lg">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-glow">
        <Cloud className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-base font-bold tracking-normal text-foreground">WeatherGPT</span>
        <span className="hidden truncate text-xs font-medium text-muted-foreground min-[380px]:block">Weather Intelligence</span>
      </span>
    </Link>
  );
}
