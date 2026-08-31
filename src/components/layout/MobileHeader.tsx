import { BellDot, UserCircle } from "lucide-react";
import { Logo } from "../brand/Logo";
import { IconButton } from "../ui/IconButton";
import { SearchInput } from "../ui/SearchInput";
import { Tooltip } from "../ui/Tooltip";
import { ThemeToggle } from "./ThemeToggle";

type MobileHeaderProps = {
  isDark: boolean;
  onToggleTheme: () => void;
};

export function MobileHeader({ isDark, onToggleTheme }: MobileHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-border/80 bg-background/88 px-4 py-3 backdrop-blur-xl lg:hidden">
      <div className="flex items-center justify-between gap-3">
        <Logo />
        <div className="flex shrink-0 items-center gap-2">
          <Tooltip label="Notifications placeholder">
            <IconButton label="Notifications placeholder" icon={<BellDot className="h-4 w-4" />} />
          </Tooltip>
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
          <Tooltip label="User profile placeholder">
            <IconButton label="User profile placeholder" icon={<UserCircle className="h-4 w-4" />} />
          </Tooltip>
        </div>
      </div>
      <div className="mt-3">
        <SearchInput placeholder="Search placeholder" aria-label="Search placeholder" />
      </div>
    </header>
  );
}
