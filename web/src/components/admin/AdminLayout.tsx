import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LogOut, Moon, Sun, Users, PlusCircle, History } from "lucide-react";
import { api } from "../../lib/api";
import { Button } from "../ui/button";
import { cn } from "../../lib/cn";
import { applyTheme, getSavedTheme, getSystemTheme, type Theme } from "../../lib/theme";
import { useMemo, useState } from "react";

function TabIcon({ to, label, icon }: { to: string; label: string; icon: React.ReactNode }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "flex flex-col items-center justify-center gap-1 py-2 text-xs",
          "transition",
          isActive ? "text-primary" : "opacity-70 hover:opacity-100"
        )
      }
      end
    >
      <div className="h-5 w-5">{icon}</div>
      <div>{label}</div>
    </NavLink>
  );
}

export default function AdminLayout() {
  const nav = useNavigate();

  const initialTheme = useMemo<Theme>(() => getSavedTheme() ?? getSystemTheme(), []);
  const [theme, setTheme] = useState<Theme>(initialTheme);

  async function logout() {
    await api.logout();
    nav("/admin/login");
  }

  function toggleTheme() {
    const next: Theme = theme === "night" ? "corporate" : "night";
    setTheme(next);
    applyTheme(next);
  }

  return (
    <div className="min-h-full bg-base-200">
      <header className="sticky top-0 z-20">
        <div className="bg-base-100/70 backdrop-blur border-b border-base-300/60">
          <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
            <div className="font-semibold tracking-tight">Seven Bridge</div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" onClick={toggleTheme} title="Toggle theme">
                {theme === "night" ? <Sun size={18} /> : <Moon size={18} />}
              </Button>
              <Button variant="ghost" size="sm" onClick={logout} title="Logout">
                <LogOut size={18} />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-4 pb-24">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 md:hidden">
        <div className="bg-base-100/80 backdrop-blur border-t border-base-300/60">
          <div className="max-w-3xl mx-auto grid grid-cols-3">
            <TabIcon to="/admin/players" label="Players" icon={<Users size={20} />} />
            <TabIcon to="/admin/new-game" label="New" icon={<PlusCircle size={20} />} />
            <TabIcon to="/admin/games" label="History" icon={<History size={20} />} />
          </div>
        </div>
      </nav>
    </div>
  );
}

