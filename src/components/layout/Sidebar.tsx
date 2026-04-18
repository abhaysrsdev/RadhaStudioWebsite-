"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  MessageSquare, 
  PieChart, 
  Settings, 
  LogOut,
  Sparkles,
  Layers
} from "lucide-react";
import { cn } from "@/lib/utils";
import { signOut } from "next-auth/react";

const menuItems = [
  { group: "Overview", items: [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { name: "Analytics", href: "/admin/analytics", icon: PieChart },
  ]},
  { group: "Management", items: [
    { name: "Products", href: "/admin/products", icon: Package },
    { name: "Bulk Orders", href: "/admin/orders", icon: ShoppingCart },
    { name: "Retailers", href: "/admin/retailers", icon: Users },
  ]},
  { group: "Support", items: [
    { name: "Inquiries", href: "/admin/inquiries", icon: MessageSquare },
    { name: "AI Insights", href: "/admin/insights", icon: Sparkles },
    { name: "Settings", href: "/admin/settings", icon: Settings },
  ]},
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-screen sticky top-0 bg-brand-text text-white p-6 flex flex-col border-r border-white/5 shadow-2xl">
      <div className="mb-10 px-2">
        <Link href="/" className="flex flex-col items-start group">
          <span className="font-serif text-2xl font-bold tracking-tight text-brand-primary">
            SHREE RADHA
          </span>
          <span className="text-[10px] uppercase tracking-[0.4em] font-medium text-white/40">SmartOS Platform</span>
        </Link>
      </div>

      <nav className="flex-grow space-y-8 overflow-y-auto no-scrollbar">
        {menuItems.map((group) => (
          <div key={group.group} className="space-y-4">
            <h4 className="px-4 text-[10px] uppercase tracking-[0.2em] font-bold text-white/20">
              {group.group}
            </h4>
            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center space-x-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-300 relative overflow-hidden group/item",
                      isActive 
                        ? "text-brand-text bg-brand-primary font-bold shadow-lg shadow-brand-primary/20" 
                        : "text-white/60 hover:text-white hover:bg-white/5"
                    )}
                  >
                    <item.icon size={18} className={cn(
                      "transition-colors",
                      isActive ? "text-brand-text" : "text-white/40 group-hover/item:text-brand-primary"
                    )} />
                    <span>{item.name}</span>
                    {isActive && (
                      <motion.div 
                        layoutId="active-pill"
                        className="absolute inset-0 bg-brand-primary -z-10"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="pt-6 mt-6 border-t border-white/5">
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex items-center space-x-3 px-4 py-3 w-full rounded-2xl text-sm font-medium text-red-400 hover:bg-red-400/10 transition-all group"
        >
          <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span>Logout Session</span>
        </button>
      </div>
    </aside>
  );
}
