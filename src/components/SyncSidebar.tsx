import { useState } from "react";
import { NavLink } from "@/components/NavLink";
import {
  Home,
  DollarSign,
  BarChart2,
  Package,
  Users,
  ShoppingCart,
  Link,
  Award,
  Zap,
  Grid,
  Code,
  ChevronRight,
  ChevronLeft,
  CreditCard,
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { title: "Início", url: "/", icon: Home },
  { title: "Financeiro", url: "/financeiro", icon: DollarSign, hasSubmenu: true },
  { title: "Relatório", url: "/relatorio", icon: BarChart2 },
  { title: "Produtos", url: "/produtos", icon: Package, badge: "NOVO", badgeColor: "green" },
  { title: "Clientes", url: "/clientes", icon: Users },
  { title: "Checkout", url: "/checkout", icon: ShoppingCart },
  { title: "Link de pagamento", url: "/link-pagamento", icon: Link },
  { title: "Prêmios", url: "/sync-awards", icon: Award },
  { title: "Scale", url: "/sync-scale", icon: Zap, badge: "AO VIVO", badgeColor: "red", badgePulse: true },
];

const devItems = [
  { title: "Central de Apps", url: "/central-de-apps", icon: Grid },
  { title: "API", url: "/api", icon: Code },
];

export function SyncSidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "fixed top-0 left-0 flex flex-col h-screen bg-sync-sidebar border-r border-border transition-all duration-300 flex-shrink-0 z-50",
        collapsed ? "w-16" : "w-60"
      )}
    >
      {/* Logo */}
      <div className={cn("flex items-center gap-2 px-4 py-5 border-b border-border", collapsed && "justify-center px-2")}>
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
          <DollarSign className="w-4 h-4 text-primary-foreground" />
        </div>
        {!collapsed && (
          <span className="font-bold text-lg tracking-tight text-foreground">
            Dashboard <span className="text-primary">Lucas</span>
          </span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        {/* Menus section */}
        {!collapsed && (
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest px-3 mb-2">Menus</p>
        )}
        <ul className="space-y-0.5">
          {menuItems.map((item) => (
            <li key={item.url}>
              <NavLink
                to={item.url}
                end={item.url === "/"}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:bg-accent hover:text-foreground transition-colors group",
                  collapsed && "justify-center px-2"
                )}
                activeClassName="bg-primary/15 text-primary font-medium"
              >
                <item.icon className="w-4 h-4 flex-shrink-0" />
                {!collapsed && (
                  <>
                    <span className="flex-1">{item.title}</span>
                    {item.badge && (
                      <span
                        className={cn(
                          "text-[10px] font-bold px-1.5 py-0.5 rounded-full",
                          item.badgeColor === "green"
                            ? "bg-sync-green/20 text-sync-green"
                            : "bg-sync-red/20 text-sync-red",
                          item.badgePulse && "animate-pulse-slow"
                        )}
                      >
                        {item.badge}
                      </span>
                    )}
                    {item.hasSubmenu && (
                      <ChevronRight className="w-3 h-3 text-muted-foreground" />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Developer section */}
        <div className="mt-6">
          {!collapsed && (
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest px-3 mb-2">Developer</p>
          )}
          <ul className="space-y-0.5">
            {devItems.map((item) => (
              <li key={item.url}>
                <NavLink
                  to={item.url}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:bg-accent hover:text-foreground transition-colors",
                    collapsed && "justify-center px-2"
                  )}
                  activeClassName="bg-primary/15 text-primary font-medium"
                >
                  <item.icon className="w-4 h-4 flex-shrink-0" />
                  {!collapsed && <span>{item.title}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Footer */}
      <div className="border-t border-border">
        {/* Collapse button */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            "w-full flex items-center gap-2 px-4 py-3 text-xs text-muted-foreground hover:text-foreground hover:bg-accent transition-colors",
            collapsed && "justify-center px-2"
          )}
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <>
              <ChevronLeft className="w-4 h-4" />
              <span>Compactar</span>
            </>
          )}
        </button>

        {/* User profile */}
        <div className={cn("flex items-center gap-3 px-4 py-3 border-t border-border", collapsed && "justify-center px-2")}>
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-bold text-primary-foreground">LF</span>
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground truncate">Lucas Ferreira</p>
              <p className="text-xs text-muted-foreground truncate">lucas@dev.com</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
