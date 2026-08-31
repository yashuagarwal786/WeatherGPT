import {
  BellDot,
  Bot,
  CloudSun,
  Gauge,
  Leaf,
  Map,
  Settings,
  ShieldAlert,
  Waves,
} from "lucide-react";
import type { NavigationItem } from "../types/navigation";

export const navigationItems: NavigationItem[] = [
  { label: "Dashboard", path: "/dashboard", icon: Gauge },
  { label: "Assistant", path: "/assistant", icon: Bot },
  { label: "Forecast", path: "/forecast", icon: CloudSun },
  { label: "Map", path: "/map", icon: Map },
  { label: "Alerts", path: "/alerts", icon: ShieldAlert },
  { label: "Climate", path: "/climate", icon: Waves },
  { label: "Agriculture", path: "/agriculture", icon: Leaf },
  { label: "Settings", path: "/settings", icon: Settings },
];

export const headerActions = {
  notifications: BellDot,
};
