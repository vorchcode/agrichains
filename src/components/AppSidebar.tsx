import { Link, useLocation } from "react-router-dom";
import { useAuth, UserRole } from "@/contexts/AuthContext";
import {
  LayoutDashboard,
  Users,
  Map,
  FileCheck,
  Shield,
  Link2,
  AlertTriangle,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Wheat,
  Sprout,
  FileText,
  Camera,
  DollarSign,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  path: string;
  icon: React.ElementType;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  // Petani
  { label: "Profil Petani", path: "/profile", icon: Users, roles: ["petani"] },
  { label: "Pencatatan Pertanian", path: "/tanam", icon: Sprout, roles: ["petani"] },
  { label: "Program Subsidi", path: "/program-subsidi", icon: DollarSign, roles: ["petani"] },
  { label: "Ajukan Subsidi", path: "/verifikasi-wajah", icon: Camera, roles: ["petani"] },
  { label: "Pengajuan KUR", path: "/pendanaan", icon: DollarSign, roles: ["petani"] },
  { label: "Ajukan Proposal", path: "/ajukan-proposal", icon: FileText, roles: ["petani"] },
  { label: "Rekomendasi", path: "/rekomendasi", icon: Sprout, roles: ["petani"] },
  
  // Investor
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard, roles: ["investor"] },
  { label: "Daftar Proposal", path: "/investor-proposals", icon: FileText, roles: ["investor"] },
  { label: "Portofolio Investasi", path: "/investor-portfolio", icon: DollarSign, roles: ["investor"] },
  
  // Bank
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard, roles: ["bank"] },
  { label: "KUR & Data Petani", path: "/bank-kur-analysis", icon: DollarSign, roles: ["bank"] },
  { label: "Analisis Kelayakan", path: "/bank-kelayakan", icon: FileCheck, roles: ["bank"] },
  { label: "Prediksi Risiko", path: "/risk", icon: AlertTriangle, roles: ["bank"] },
  
  // Kementerian
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard, roles: ["kementerian"] },
  { label: "Peta Potensi", path: "/peta", icon: Map, roles: ["kementerian"] },
  { label: "Monitoring Subsidi", path: "/kementerian-monitoring", icon: Shield, roles: ["kementerian"] },
  { label: "Deteksi Fraud", path: "/fraud", icon: AlertTriangle, roles: ["kementerian"] },
  { label: "Blockchain Audit", path: "/blockchain", icon: Link2, roles: ["kementerian"] },
  { label: "Prediksi Risiko", path: "/risk", icon: AlertTriangle, roles: ["kementerian"] },
  { label: "Kontrol Program", path: "/program-control", icon: FileText, roles: ["kementerian"] },
];

const roleLabels: Record<UserRole, string> = {
  petani: "Petani",
  investor: "Investor",
  bank: "Bank",
  kementerian: "Kementerian Pertanian",
};

export default function AppSidebar() {
  const { role, userName, logout } = useAuth();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const filteredItems = navItems.filter((item) => item.roles.includes(role));

  return (
    <aside
      className={cn(
        "h-screen flex flex-col transition-all duration-300 gradient-primary",
        collapsed ? "w-[72px]" : "w-[260px]"
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-sidebar-border">
        <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-accent flex items-center justify-center">
          <Wheat className="w-5 h-5 text-accent-foreground" />
        </div>
        {!collapsed && (
          <div className="animate-fade-in overflow-hidden">
            <h1 className="text-sm font-bold text-sidebar-foreground leading-tight">TABA</h1>
            <p className="text-[10px] text-sidebar-foreground/60 leading-tight">Sistem  & Subsidi</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {filteredItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                  : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
              )}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span className="animate-fade-in">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* User + Collapse */}
      <div className="px-2 pb-4 space-y-2">
        {!collapsed && (
          <div className="px-3 py-3 rounded-lg bg-sidebar-accent/40 animate-fade-in">
            <p className="text-xs font-semibold text-sidebar-foreground">{userName}</p>
            <p className="text-[10px] text-sidebar-foreground/60">{roleLabels[role]}</p>
          </div>
        )}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent/50 transition-colors text-xs"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
          <button
            onClick={logout}
            className="flex items-center justify-center px-3 py-2 rounded-lg text-sidebar-foreground/60 hover:text-destructive hover:bg-sidebar-accent/50 transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
