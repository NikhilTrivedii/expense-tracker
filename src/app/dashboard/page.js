"use client";
import AuthGuard from "@/components/AuthGuard";
import AppShell from "@/components/AppShell";
import DashboardCharts from "@/components/DashboardCharts";
import { useExpense } from "@/context/ExpenseContext";
import { calcSummary, formatINR } from "@/lib/finance";
import { Wallet, TrendingUp, TrendingDown, PiggyBank, Target, AlertTriangle } from "lucide-react";
import Link from "next/link";

function DashboardContent() {
  const { transactions, budgets, insights, categories } = useExpense();
  const summary = calcSummary(transactions);
  const now = new Date();
  const monthExp = transactions
    .filter((t) => t.type === "expense")
    .filter((t) => {
      const d = new Date(t.date);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    })
    .reduce((s, t) => s + Number(t.amount), 0);
  const totalBudget = budgets.reduce((s, b) => s + b.limit, 0);
  const budgetRemaining = Math.max(0, totalBudget - monthExp);

  const cards = [
    { label: "Total Balance", value: summary.balance, icon: Wallet, color: "from-emerald-500 to-teal-400" },
    { label: "Total Income", value: summary.income, icon: TrendingUp, color: "from-blue-500 to-cyan-400" },
    { label: "Total Expenses", value: summary.expenses, icon: TrendingDown, color: "from-purple-500 to-pink-400" },
    { label: "Savings", value: summary.savings, icon: PiggyBank, color: "from-amber-500 to-orange-400" },
    { label: "Budget Remaining", value: budgetRemaining, icon: Target, color: "from-indigo-500 to-violet-400" },
  ];

  return (
    <AppShell title="Financial Dashboard">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">
        {cards.map((c, i) => (
          <div key={i} className="glass-card p-5 hover:scale-[1.02] transition-transform">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center mb-3`}>
              <c.icon size={20} className="text-white" />
            </div>
            <p className="text-xs uppercase tracking-wider mb-1" style={{ color: "var(--text-muted)" }}>{c.label}</p>
            <p className="font-heading text-xl font-bold">{formatINR(c.value)}</p>
          </div>
        ))}
      </div>

      <div className="glass-card p-6 mb-8">
        <h2 className="font-heading font-semibold mb-4 flex items-center gap-2">
          <AlertTriangle size={18} className="text-amber-500" /> Smart Insights
        </h2>
        <div className="space-y-3">
          {insights.map((ins, i) => (
            <div
              key={i}
              className={`p-4 rounded-xl text-sm ${
                ins.type === "danger" ? "budget-danger" : ins.type === "warning" ? "budget-warning" : "budget-safe"
              }`}
            >
              {ins.text}
            </div>
          ))}
        </div>
      </div>

      <DashboardCharts />

      <div className="mt-8 flex flex-wrap gap-4">
        <Link href="/transactions/add" className="btn-primary">+ Add Transaction</Link>
        <Link href="/reports" className="btn-outline">View Reports</Link>
      </div>
    </AppShell>
  );
}

export default function DashboardPage() {
  return (
    <AuthGuard>
      <DashboardContent />
    </AuthGuard>
  );
}
