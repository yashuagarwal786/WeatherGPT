import { BellDot, Globe2, MapPin, UserCircle } from "lucide-react";
import { Dropdown } from "../ui/Dropdown";
import { IconButton } from "../ui/IconButton";
import { SearchInput } from "../ui/SearchInput";
import { Tooltip } from "../ui/Tooltip";
import { ThemeToggle } from "./ThemeToggle";

type HeaderProps = {
  isDark: boolean;
  onToggleTheme: () => void;
};

export function Header({ isDark, onToggleTheme }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-border/80 bg-background/82 backdrop-blur-xl">
      <div className="flex min-h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <div className="hidden min-w-0 items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-sm font-semibold text-foreground shadow-soft md:flex">
          <MapPin className="h-4 w-4 shrink-0 text-accent" />
          <span className="truncate">Location placeholder</span>
        </div>

        <div className="min-w-0 flex-1">
          <SearchInput placeholder="Search placeholder" aria-label="Search placeholder" />
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <Dropdown label="Language placeholder" defaultValue="en" className="w-[5.75rem]">
            <option value="en">EN</option>
            <option value="es">ES</option>
            <option value="fr">FR</option>
          </Dropdown>

          <Tooltip label="Language placeholder">
            <IconButton label="Language placeholder" icon={<Globe2 className="h-4 w-4" />} className="hidden" />
          </Tooltip>

          <Tooltip label="Notifications placeholder">
            <IconButton label="Notifications placeholder" icon={<BellDot className="h-4 w-4" />} />
          </Tooltip>

          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />

          <Tooltip label="User profile placeholder">
            <IconButton label="User profile placeholder" icon={<UserCircle className="h-4 w-4" />} />
          </Tooltip>
        </div>
      </div>
    </header>
  );
}
