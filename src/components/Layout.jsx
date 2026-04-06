import { Outlet, Link, useLocation } from "react-router-dom";
import { Home, FileText, Database, LogOut, Menu, X, Receipt, BookOpen, ArrowLeftRight, ClipboardList } from "lucide-react";
import { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";

const navItems = [
  { path: "/", label: "Início", icon: Home },
  { path: "/formularios", label: "Formulários", icon: FileText },
  { path: "/faturamento", label: "Faturamento", icon: Receipt },
  { path: "/submissions", label: "BD Consórcio", icon: Database },
  { path: "/faturamento-db", label: "BD Faturamento", icon: BookOpen },
  { path: "/transferencias", label: "Transferências", icon: ArrowLeftRight },
  { path: "/porto-transferencia-db", label: "BD Transferências", icon: ArrowLeftRight },
  { path: "/cadastro-manual", label: "Cadastro Manual", icon: ClipboardList },
];

export default function Layout() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    base44.auth.logout();
  };

  return (
    <div className="min-h-screen flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-primary text-primary-foreground border-r border-sidebar-border">
        <div className="p-4 border-b border-sidebar-border flex items-center justify-center">
          <img src="https://media.base44.com/images/public/69cf6191d0628c6b94ce8676/021ce9210_Vertical-1.png" alt="Master Prime" className="h-24 w-auto" />
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-secondary text-secondary-foreground"
                    : "text-primary-foreground/70 hover:bg-sidebar-accent hover:text-primary-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-sidebar-border">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-primary-foreground/70 hover:bg-sidebar-accent hover:text-primary-foreground transition-all w-full"
          >
            <LogOut className="h-4 w-4" />
            Sair
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-primary text-primary-foreground px-4 py-3 flex items-center justify-between">
        <img src="https://media.base44.com/images/public/69cf6191d0628c6b94ce8676/021ce9210_Vertical-1.png" alt="Master Prime" className="h-10 w-auto" />
        <Button variant="ghost" size="icon" onClick={() => setMobileOpen(!mobileOpen)} className="text-primary-foreground">
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/50" onClick={() => setMobileOpen(false)}>
          <div className="bg-primary w-64 h-full p-4 pt-16" onClick={(e) => e.stopPropagation()}>
            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? "bg-secondary text-secondary-foreground"
                        : "text-primary-foreground/70 hover:bg-sidebar-accent"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <button
              onClick={handleLogout}
              className="mt-4 flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-primary-foreground/70 hover:bg-sidebar-accent w-full"
            >
              <LogOut className="h-4 w-4" />
              Sair
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 md:overflow-auto">
        <div className="md:hidden h-14" />
        <Outlet />
      </main>
    </div>
  );
}