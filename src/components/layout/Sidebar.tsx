import { NavLink } from "react-router-dom";
import { navigationItems } from "../../data/navigation";
import { cn } from "../../utils/cn";
import { Badge } from "../ui/Badge";
import { Logo } from "../brand/Logo";

export function Sidebar() {
  return (
    <aside className="glass-panel fixed inset-y-0 left-0 z-30 hidden w-72 flex-col p-5 lg:flex">
      <Logo />

      <nav className="mt-8 flex flex-1 flex-col gap-1" aria-label="Primary navigation">
        {navigationItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "focus-ring group flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold text-muted-foreground transition duration-200 hover:bg-muted hover:text-foreground",
                isActive && "bg-primary text-primary-foreground shadow-soft hover:bg-primary hover:text-primary-foreground",
              )
            }
          >
            <item.icon className="h-4 w-4 shrink-0" />
            <span className="truncate">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <section className="rounded-xl border border-border bg-surface/80 p-4 shadow-soft" aria-label="Product phase">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-foreground">Phase 1</p>
          <Badge tone="accent">Foundation</Badge>
        </div>
        <p className="mt-2 text-xs leading-5 text-muted-foreground">
          Frontend system, navigation, theming, and layout only.
        </p>
      </section>
    </aside>
  );
}
