"use client";
import AuthGuard from "@/components/AuthGuard";
import AppShell from "@/components/AppShell";
import { useExpense } from "@/context/ExpenseContext";
import { useRouter } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";
import { LogOut, User, Mail, Shield } from "lucide-react";

function ProfileContent() {
  const { user, logout, setUser, isAuth } = useExpense();
  const router = useRouter();
  const display = user || { name: "Demo User", email: "demo@expense.com" };

  return (
    <AppShell title="Profile Settings">
      <div className="glass-card p-8 max-w-lg">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-emerald-500 to-purple-500 flex items-center justify-center text-3xl text-white font-bold mb-4">
          {display.name?.[0]?.toUpperCase() || "U"}
        </div>
        <h2 className="font-heading text-2xl font-bold">{display.name}</h2>
        <p className="flex items-center gap-2 mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
          <Mail size={14} /> {display.email}
        </p>
        {display.verified !== false && (
          <span className="inline-flex items-center gap-1 mt-2 text-xs text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">
            <Shield size={12} /> Email Verified
          </span>
        )}

        <div className="mt-8 space-y-4">
          <div>
            <label className="text-sm font-medium flex items-center gap-2"><User size={14} /> Display Name</label>
            <input
              defaultValue={display.name}
              onBlur={(e) => setUser({ ...display, name: e.target.value })}
              className="w-full mt-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10"
            />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Theme</span>
            <ThemeToggle />
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm">Currency</span>
            <span className="font-semibold">INR (₹)</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm">Language</span>
            <span>English</span>
          </div>
        </div>

        {isAuth ? (
          <button
            type="button"
            onClick={() => { logout(); router.push("/"); }}
            className="mt-8 w-full py-3 rounded-xl border border-red-500/30 text-red-400 flex items-center justify-center gap-2 hover:bg-red-500/10"
          >
            <LogOut size={18} /> Logout
          </button>
        ) : (
          <p className="mt-6 text-sm">
            <a href="/login" className="text-emerald-500 font-semibold">Login</a> to save profile permanently.
          </p>
        )}
      </div>

      <div className="glass-card p-6 mt-6 max-w-lg">
        <h3 className="font-semibold mb-2">🏅 Achievements</h3>
        <div className="flex flex-wrap gap-2">
          {["First Expense", "Budget Master", "7-Day Streak", "Saver Pro"].map((b) => (
            <span key={b} className="px-3 py-1.5 rounded-full bg-purple-500/15 text-purple-400 text-xs font-semibold">{b}</span>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

export default function ProfilePage() {
  return <AuthGuard><ProfileContent /></AuthGuard>;
}
