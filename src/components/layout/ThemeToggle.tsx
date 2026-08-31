import { Moon, Sun } from "lucide-react";
import { IconButton } from "../ui/IconButton";
import { Tooltip } from "../ui/Tooltip";

type ThemeToggleProps = {
  isDark: boolean;
  onToggle: () => void;
};

export function ThemeToggle({ isDark, onToggle }: ThemeToggleProps) {
  return (
    <Tooltip label={isDark ? "Switch to light mode" : "Switch to dark mode"}>
      <IconButton
        label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        icon={isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        onClick={onToggle}
      />
    </Tooltip>
  );
}
