import { cn } from "@/lib/utils";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Calendar,
  Users,
  Image,
  Briefcase,
  StickyNote,
  Package,
  CreditCard,
  BarChart3,
  Shield,
  LogOut,
  X,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Agendamentos", href: "/agendamentos", icon: Calendar },
  { name: "Clientes", href: "/clientes", icon: Users },
  { name: "Galeria", href: "/galeria", icon: Image },
  { name: "Portfólio", href: "/portfolio", icon: Briefcase },
  { name: "Notas", href: "/notas", icon: StickyNote },
  { name: "Estoque", href: "/estoque", icon: Package },
  { name: "Pagamentos", href: "/pagamentos", icon: CreditCard },
  { name: "Estatísticas", href: "/estatisticas", icon: BarChart3 },
  { name: "Centro Legal", href: "/legal", icon: Shield },
];

interface SidebarContentProps {
  onClose?: () => void;
}

export function SidebarContent({ onClose }: SidebarContentProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
    if (onClose) onClose();
  };

  return (
    <div className="flex h-full w-full flex-col bg-sidebar">
      {/* Logo */}
      <div className="flex min-h-36 items-center justify-center px-0 py-6 relative">
        <h1
          className="text-3xl font-bold titulo-gradient text-center"
          style={{ fontFamily: "Lobster, cursive", letterSpacing: "-0.5px" }}
        >
          Tattoo Artist
          <span className="block text-4xl">Agendor</span>
        </h1>
        {onClose && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-sidebar-foreground lg:hidden"
          >
            <X className="h-6 w-6" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="ios-scroll flex flex-1 flex-col overflow-y-auto px-3 py-8">
        <div className="flex flex-col flex-1 justify-between gap-2 mt-4 mb-4">
          {navigation.map((item) => {
            const isActive =
              location.pathname === item.href ||
              (item.href === "/dashboard" && location.pathname === "/");
            return (
              <Link
                key={item.name}
                to={item.href}
                onClick={onClose}
                className={cn(
                  "group flex items-center rounded-lg px-3 py-2 text-base font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "text-sidebar-foreground hover:bg-primary/20 hover:text-primary transition-all",
                )}
              >
                <item.icon
                  className={cn(
                    "mr-3 h-6 w-6 flex-shrink-0",
                    isActive
                      ? "text-primary-foreground"
                      : "text-sidebar-foreground",
                  )}
                />
                {item.name}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Logout */}
      <div className="p-3">
        <button
          onClick={handleLogout}
          className="group flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        >
          <LogOut className="mr-3 h-5 w-5 flex-shrink-0" />
          Sair
        </button>
      </div>

      {/* Credit */}
      <div className="mt-auto p-4 border-t border-sidebar-border/50 text-center">
        <a
          href="https://precodexsolutions.pt"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] font-medium tracking-wider uppercase transition-all hover:opacity-80"
        >
          <span className="text-white/40">Desenvolvido por </span>
          <span className="precodex-gradient font-bold">Precodex</span>
        </a>
      </div>
    </div>
  );
}

export function Sidebar() {
  return (
    <div className="hidden h-screen-safe w-64 flex-col border-r border-sidebar-border bg-sidebar shadow-2xl lg:flex">
      <SidebarContent />
    </div>
  );
}
