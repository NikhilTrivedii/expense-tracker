"use client";
import { useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import AppShell from "@/components/AppShell";
import { useExpense } from "@/context/ExpenseContext";
import { formatINR } from "@/lib/finance";
import { Plus } from "lucide-react";

function GoalsContent() {
  const { goals, addGoal, updateGoal } = useExpense();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", target: "", saved: "", deadline: "", icon: "🎯" });

  const handleAdd = (e) => {
    e.preventDefault();
    addGoal(form);
    setShowForm(false);
    setForm({ title: "", target: "", saved: "", deadline: "", icon: "🎯" });
  };

  return (
    <AppShell title="Goals & Savings">
      <button type="button" onClick={() => setShowForm(!showForm)} className="btn-primary mb-6 flex items-center gap-2">
        <Plus size={18} /> New Goal
      </button>

      {showForm && (
        <form onSubmit={handleAdd} className="glass-card p-6 mb-6 grid md:grid-cols-2 gap-4">
          <input placeholder="Goal title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="px-4 py-3 rounded-xl bg-white/5 border border-white/10" />
          <input placeholder="Icon emoji" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} className="px-4 py-3 rounded-xl bg-white/5 border border-white/10" />
          <input type="number" placeholder="Target ₹" required value={form.target} onChange={(e) => setForm({ ...form, target: e.target.value })} className="px-4 py-3 rounded-xl bg-white/5 border border-white/10" />
          <input type="number" placeholder="Saved so far ₹" value={form.saved} onChange={(e) => setForm({ ...form, saved: e.target.value })} className="px-4 py-3 rounded-xl bg-white/5 border border-white/10" />
          <input type="date" required value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 md:col-span-2" />
          <button type="submit" className="btn-primary md:col-span-2">Create Goal</button>
        </form>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {goals.map((g) => {
          const pct = g.target ? Math.min(100, (g.saved / g.target) * 100) : 0;
          const daysLeft = Math.ceil((new Date(g.deadline) - new Date()) / 86400000);
          return (
            <div key={g.id} className="glass-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{g.icon}</span>
                <div>
                  <h3 className="font-heading font-bold">{g.title}</h3>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>{daysLeft > 0 ? `${daysLeft} days left` : "Deadline passed"}</p>
                </div>
              </div>
              <div className="h-3 rounded-full bg-white/10 mb-2 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-500 to-purple-500 transition-all" style={{ width: `${pct}%` }} />
              </div>
              <p className="text-sm font-semibold">{formatINR(g.saved)} / {formatINR(g.target)}</p>
              <p className="text-emerald-500 text-sm mt-1">{Math.round(pct)}% complete</p>
              <button type="button" onClick={() => updateGoal(g.id, { saved: Math.min(g.target, g.saved + 5000) })} className="mt-4 text-sm text-emerald-500 hover:underline">
                + Add ₹5,000 (demo)
              </button>
            </div>
          );
        })}
      </div>

      <div className="glass-card p-6 mt-8">
        <h3 className="font-semibold mb-2">🏆 Savings Streak</h3>
        <p className="text-3xl font-bold text-emerald-500">12 days</p>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Keep logging expenses to maintain your streak!</p>
      </div>
    </AppShell>
  );
}

export default function GoalsPage() {
  return <AuthGuard><GoalsContent /></AuthGuard>;
}
