"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import AuthGuard from "@/components/AuthGuard";
import AppShell from "@/components/AppShell";
import { useExpense } from "@/context/ExpenseContext";
import { PAYMENT_METHODS, TX_TYPES } from "@/lib/constants";
import { parseNaturalLanguage } from "@/lib/insights";
import { Sparkles, Mic } from "lucide-react";

function AddTransactionContent() {
  const { addTransaction, categories } = useExpense();
  const router = useRouter();
  const [nlp, setNlp] = useState("");
  const [form, setForm] = useState({
    type: "expense",
    amount: "",
    category: "food",
    description: "",
    date: new Date().toISOString().split("T")[0],
    paymentMethod: "UPI",
    notes: "",
    tags: "",
  });

  const handleNlp = () => {
    const parsed = parseNaturalLanguage(nlp);
    if (parsed) {
      setForm((f) => ({ ...f, ...parsed, amount: String(parsed.amount) }));
    } else alert('Try: "Spent ₹250 on lunch yesterday"');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addTransaction({
      ...form,
      amount: Number(form.amount),
      tags: form.tags ? form.tags.split(",").map((t) => t.trim()) : [],
    });
    router.push("/transactions");
  };

  const expenseCats = categories.filter((c) => c.type !== "income" || c.id === "other");

  return (
    <AppShell title="Add Transaction">
      <div className="glass-card p-6 mb-6">
        <p className="text-sm font-semibold mb-2 flex items-center gap-2"><Sparkles size={16} className="text-purple-500" /> AI Natural Language Entry</p>
        <div className="flex gap-2">
          <input value={nlp} onChange={(e) => setNlp(e.target.value)} placeholder='e.g. "Spent ₹250 on lunch yesterday"' className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none" />
          <button type="button" onClick={handleNlp} className="btn-primary !px-4">Parse</button>
          <button type="button" onClick={() => setNlp("Spent ₹250 on lunch yesterday")} className="p-3 rounded-xl glass-card" title="Voice demo"><Mic size={20} /></button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8 grid md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">Type</label>
          <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full mt-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10">
            {TX_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium">Amount (₹)</label>
          <input type="number" required min="0" step="0.01" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className="w-full mt-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10" />
        </div>
        <div>
          <label className="text-sm font-medium">Category</label>
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full mt-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10">
            {expenseCats.map((c) => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium">Date</label>
          <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full mt-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10" />
        </div>
        <div className="md:col-span-2">
          <label className="text-sm font-medium">Description</label>
          <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full mt-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10" required />
        </div>
        <div>
          <label className="text-sm font-medium">Payment Method</label>
          <select value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })} className="w-full mt-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10">
            {PAYMENT_METHODS.map((p) => <option key={p}>{p}</option>)}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium">Tags (comma separated)</label>
          <input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} className="w-full mt-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10" placeholder="daily, recurring" />
        </div>
        <div className="md:col-span-2">
          <label className="text-sm font-medium">Notes</label>
          <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={3} className="w-full mt-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10" />
        </div>
        <div className="md:col-span-2">
          <button type="submit" className="btn-primary w-full md:w-auto">Save Transaction</button>
        </div>
      </form>
    </AppShell>
  );
}

export default function AddTransactionPage() {
  return <AuthGuard><AddTransactionContent /></AuthGuard>;
}
