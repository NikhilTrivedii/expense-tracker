"use client";
import { useState, useMemo } from "react";
import AuthGuard from "@/components/AuthGuard";
import AppShell from "@/components/AppShell";
import { useExpense } from "@/context/ExpenseContext";
import { formatINR } from "@/lib/finance";
import { TX_TYPES } from "@/lib/constants";
import { Search, Trash2, Download } from "lucide-react";
import { exportTransactionsCSV } from "@/utils/export";

function TransactionsContent() {
  const { transactions, categories, deleteTransaction } = useExpense();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [catFilter, setCatFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      if (typeFilter !== "all" && t.type !== typeFilter) return false;
      if (catFilter !== "all" && t.category !== catFilter) return false;
      if (dateFrom && t.date < dateFrom) return false;
      if (dateTo && t.date > dateTo) return false;
      if (search) {
        const q = search.toLowerCase();
        const cat = categories.find((c) => c.id === t.category)?.name || "";
        if (!t.description?.toLowerCase().includes(q) && !cat.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [transactions, search, typeFilter, catFilter, dateFrom, dateTo, categories]);

  return (
    <AppShell title="Transaction History">
      <div className="glass-card p-4 mb-6 flex flex-wrap gap-3 items-end">
        <div className="flex-1 min-w-[200px] relative">
          <Search className="absolute left-3 top-3 opacity-40" size={18} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 outline-none" />
        </div>
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10">
          <option value="all">All Types</option>
          {TX_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10">
          <option value="all">All Categories</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10" />
        <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10" />
        <button type="button" onClick={() => exportTransactionsCSV(filtered, categories)} className="btn-outline !py-2.5 flex items-center gap-2">
          <Download size={16} /> CSV
        </button>
      </div>

      <div className="space-y-3">
        {filtered.map((t) => {
          const cat = categories.find((c) => c.id === t.category);
          const isIncome = t.type === "income";
          return (
            <div key={t.id} className="glass-card p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl" style={{ background: `${cat?.color || "#64748b"}22` }}>
                  {cat?.icon || "📦"}
                </div>
                <div>
                  <p className="font-semibold">{t.description}</p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {cat?.name} · {t.date} · {t.paymentMethod} · {t.type}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`font-bold ${isIncome ? "text-emerald-500" : "text-red-400"}`}>
                  {isIncome ? "+" : "-"}{formatINR(t.amount)}
                </span>
                <button type="button" onClick={() => deleteTransaction(t.id)} className="p-2 rounded-lg hover:bg-red-500/10 text-red-400">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && <p className="text-center py-12 opacity-60">No transactions found</p>}
      </div>
    </AppShell>
  );
}

export default function TransactionsPage() {
  return <AuthGuard><TransactionsContent /></AuthGuard>;
}
