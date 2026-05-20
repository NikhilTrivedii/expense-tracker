"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  PlusCircle,
  History,
  PieChart,
  Target,
  Bell,
  User,
  HelpCircle,
  IndianRupee,
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import RupeeBackground from "./RupeeBackground";

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/transactions", label: "History", icon: History },
  { href: "/transactions/add", label: "Add", icon: PlusCircle, fab: true },
  { href: "/budget", label: "Budget", icon: PieChart },
  { href: "/goals", label: "Goals", icon: Target },
];

export default function AppShell({ children, title }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen relative">
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />
      <div className="ambient-orb ambient-orb-3" />
      <div className="fintech-grid" />
      <div className="scan-line" />
      <RupeeBackground />

      <nav className="glass-nav fixed top-0 left-0 right-0 z-50 py-3">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/25 group-hover:scale-110 transition-transform">
              <IndianRupee size={18} className="text-white" />
            </div>
            <span className="font-heading font-bold text-lg hidden sm:block">
              Expense<span className="text-emerald-500">Tracker</span>
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-1">
            {NAV.filter((n) => !n.fab).map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  pathname === href ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : "hover:bg-white/10"
                }`}
                style={{ color: pathname === href ? undefined : "var(--text-secondary)" }}
              >
                {label}
              </Link>
            ))}
            <Link href="/reports" className="px-4 py-2 rounded-xl text-sm font-medium" style={{ color: "var(--text-secondary)" }}>Reports</Link>
            <Link href="/notifications" className="relative p-2 rounded-xl hover:bg-white/10">
              <Bell size={20} style={{ color: "var(--text-secondary)" }} />
            </Link>
            <Link href="/profile" className="p-2 rounded-xl hover:bg-white/10">
              <User size={20} style={{ color: "var(--text-secondary)" }} />
            </Link>
            <ThemeToggle />
          </div>
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <Link href="/profile"><User size={20} /></Link>
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 pt-24 pb-28 md:pb-12">
        {title && (
          <h1 className="font-heading text-2xl md:text-3xl font-bold mb-6 gradient-text">{title}</h1>
        )}
        {children}
      </main>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass-nav border-t border-white/10 px-2 py-2 safe-bottom">
        <div className="flex items-center justify-around">
          {NAV.map(({ href, label, icon: Icon, fab }) =>
            fab ? (
              <Link
                key={href}
                href={href}
                className="fab-add -mt-8 w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-400 flex items-center justify-center shadow-xl shadow-emerald-500/40 text-white"
              >
                <PlusCircle size={28} />
              </Link>
            ) : (
              <Link
                key={href}
                href={href}
                className={`flex flex-col items-center gap-0.5 p-2 text-xs ${
                  pathname === href ? "text-emerald-500" : "opacity-60"
                }`}
              >
                <Icon size={22} />
                <span>{label}</span>
              </Link>
            )
          )}
        </div>
      </nav>

      <Link
        href="/help"
        className="hidden md:flex fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full glass-card items-center justify-center hover:scale-110 transition-transform"
      >
        <HelpCircle size={22} className="text-emerald-500" />
      </Link>
    </div>
  );
}
