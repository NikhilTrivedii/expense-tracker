"use client";
import AuthGuard from "@/components/AuthGuard";
import AppShell from "@/components/AppShell";
import DashboardCharts from "@/components/DashboardCharts";
import { useExpense } from "@/context/ExpenseContext";
import { calcSummary, formatINR, categoryTotals } from "@/lib/finance";
import { exportTransactionsCSV, exportBudgetCSV } from "@/utils/export";
import { Download, FileText } from "lucide-react";

function ReportsContent() {
  const { transactions, categories, budgets } = useExpense();
  const summary = calcSummary(transactions);
  const catTotals = categoryTotals(transactions, "expense");

  const handlePdf = () => {
    window.print();
  };

  return (
    <AppShell title="Reports & Analytics">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { l: "Income", v: summary.income },
          { l: "Expenses", v: summary.expenses },
          { l: "Savings", v: summary.savings },
          { l: "Investments", v: summary.investments },
        ].map((s) => (
          <div key={s.l} className="glass-card p-4 text-center">
            <p className="text-xs uppercase opacity-60">{s.l}</p>
            <p className="font-bold text-lg">{formatINR(s.v)}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <button type="button" onClick={() => exportTransactionsCSV(transactions, categories)} className="btn-outline flex items-center gap-2">
          <Download size={16} /> Export CSV (Transactions)
        </button>
        <button type="button" onClick={() => exportBudgetCSV(budgets, categories, transactions)} className="btn-outline flex items-center gap-2">
          <Download size={16} /> Export CSV (Budgets)
        </button>
        <button type="button" onClick={handlePdf} className="btn-primary flex items-center gap-2">
          <FileText size={16} /> Print / PDF Report
        </button>
      </div>

      <DashboardCharts />

      <div className="glass-card p-6 mt-8">
        <h3 className="font-heading font-semibold mb-4">Category Breakdown</h3>
        <div className="space-y-2">
          {Object.entries(catTotals).map(([cat, amt]) => (
            <div key={cat} className="flex justify-between text-sm py-2 border-b border-white/5">
              <span>{categories.find((c) => c.id === cat)?.name || cat}</span>
              <span className="font-semibold">{formatINR(amt)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card p-6 mt-6">
        <h3 className="font-semibold mb-2">📅 Expense Heatmap (Demo)</h3>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 28 }, (_, i) => (
            <div
              key={i}
              className="aspect-square rounded-md"
              style={{ background: `rgba(16,185,129,${0.1 + Math.random() * 0.6})` }}
              title={`Day ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </AppShell>
  );
}

export default function ReportsPage() {
  return <AuthGuard><ReportsContent /></AuthGuard>;
}
