import { NavLink } from "react-router-dom";
import { navigationItems } from "../../data/navigation";
import { cn } from "../../utils/cn";

export function MobileNav() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface/92 px-2 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2 shadow-lift backdrop-blur-xl lg:hidden"
      aria-label="Mobile navigation"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 gap-1">
        {navigationItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "focus-ring flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg px-1 text-[0.64rem] font-semibold text-muted-foreground transition",
                isActive && "bg-primary text-primary-foreground shadow-soft",
              )
            }
          >
            <item.icon className="h-4 w-4" />
            <span className="max-w-full truncate">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
