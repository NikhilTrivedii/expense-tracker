"use client";
import { useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import AppShell from "@/components/AppShell";
import { useExpense } from "@/context/ExpenseContext";
import { formatINR, budgetStatus } from "@/lib/finance";

function BudgetContent() {
  const { budgets, transactions, categories, updateBudget } = useExpense();
  const [editCat, setEditCat] = useState("");
  const [editLimit, setEditLimit] = useState("");
  const now = new Date();

  const monthExpenses = transactions.filter((t) => {
    const d = new Date(t.date);
    return t.type === "expense" && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });

  const saveBudget = () => {
    if (editCat && editLimit) {
      updateBudget(editCat, editLimit);
      setEditCat("");
      setEditLimit("");
    }
  };

  return (
    <AppShell title="Budget Management">
      <div className="glass-card p-6 mb-8">
        <h2 className="font-semibold mb-4">Set Category Budget</h2>
        <div className="flex flex-wrap gap-3">
          <select value={editCat} onChange={(e) => setEditCat(e.target.value)} className="px-4 py-3 rounded-xl bg-white/5 border border-white/10">
            <option value="">Select category</option>
            {categories.filter((c) => c.type !== "income").map((c) => (
              <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
            ))}
          </select>
          <input type="number" placeholder="Monthly limit ₹" value={editLimit} onChange={(e) => setEditLimit(e.target.value)} className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 flex-1 min-w-[160px]" />
          <button type="button" onClick={saveBudget} className="btn-primary">Save Budget</button>
        </div>
      </div>

      <div className="grid gap-4">
        {budgets.map((b) => {
          const spent = monthExpenses.filter((t) => t.category === b.category).reduce((s, t) => s + Number(t.amount), 0);
          const pct = b.limit ? Math.min(100, (spent / b.limit) * 100) : 0;
          const status = budgetStatus(spent, b.limit);
          const cat = categories.find((c) => c.id === b.category);
          const statusClass = status === "danger" ? "budget-danger" : status === "warning" ? "budget-warning" : "budget-safe";
          const barColor = status === "danger" ? "bg-red-500" : status === "warning" ? "bg-amber-500" : "bg-emerald-500";

          return (
            <div key={b.category} className="glass-card p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{cat?.icon}</span>
                  <div>
                    <h3 className="font-heading font-bold">{cat?.name || b.category}</h3>
                    <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                      {formatINR(spent)} / {formatINR(b.limit)}
                    </p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${statusClass}`}>
                  {status === "safe" ? "Safe" : status === "warning" ? "80% Warning" : "Exceeded!"}
                </span>
              </div>
              <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                <div className={`h-full ${barColor} transition-all duration-700`} style={{ width: `${pct}%` }} />
              </div>
              <p className="text-sm mt-2" style={{ color: "var(--text-secondary)" }}>
                Remaining: {formatINR(Math.max(0, b.limit - spent))} ({Math.round(pct)}% used)
              </p>
              {status === "warning" && <p className="text-amber-500 text-sm mt-1">⚠️ Approaching budget limit</p>}
              {status === "danger" && <p className="text-red-400 text-sm mt-1">🚨 Budget exceeded — review spending</p>}
            </div>
          );
        })}
      </div>

      <div className="glass-card p-6 mt-8">
        <h3 className="font-semibold mb-2">💡 Budget Recommendations</h3>
        <ul className="text-sm space-y-2" style={{ color: "var(--text-secondary)" }}>
          <li>• Keep food budget at 15–20% of monthly income</li>
          <li>• Set entertainment cap to avoid impulse spending</li>
          <li>• Allocate 20% to savings & emergency fund</li>
        </ul>
      </div>
    </AppShell>
  );
}

export default function BudgetPage() {
  return <AuthGuard><BudgetContent /></AuthGuard>;
}
