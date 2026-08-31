import { Outlet } from "react-router-dom";
import { useTheme } from "../hooks/useTheme";
import { Header } from "../components/layout/Header";
import { MobileHeader } from "../components/layout/MobileHeader";
import { MobileNav } from "../components/layout/MobileNav";
import { Sidebar } from "../components/layout/Sidebar";

export function AppLayout() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Sidebar />
      <MobileHeader isDark={isDark} onToggleTheme={toggleTheme} />

      <div className="lg:pl-72">
        <div className="hidden lg:block">
          <Header isDark={isDark} onToggleTheme={toggleTheme} />
        </div>
        <main className="mx-auto w-full max-w-[118rem] px-4 pb-36 pt-5 sm:px-6 lg:px-8 lg:pb-10 lg:pt-8">
          <Outlet />
        </main>
      </div>

      <MobileNav />
    </div>
  );
}
