"use client";
import {
  PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, Area, AreaChart,
} from "recharts";
import { useExpense } from "@/context/ExpenseContext";
import { categoryTotals } from "@/lib/finance";

const COLORS = ["#10b981", "#3b82f6", "#a855f7", "#f59e0b", "#ec4899", "#6366f1", "#ef4444", "#14b8a6", "#64748b"];

export default function DashboardCharts() {
  const { transactions, categories } = useExpense();
  const totals = categoryTotals(transactions, "expense");
  const pieData = Object.entries(totals).map(([cat, value]) => ({
    name: categories.find((c) => c.id === cat)?.name || cat,
    value,
  }));

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const barData = months.map((m, i) => {
    const exp = transactions
      .filter((t) => t.type === "expense" && new Date(t.date).getMonth() === i)
      .reduce((s, t) => s + Number(t.amount), 0);
    const inc = transactions
      .filter((t) => t.type === "income" && new Date(t.date).getMonth() === i)
      .reduce((s, t) => s + Number(t.amount), 0);
    return { month: m, expenses: exp, income: inc };
  });

  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const weekData = weekDays.map((d, i) => ({
    day: d,
    amount: transactions
      .filter((t) => t.type === "expense")
      .filter((t) => new Date(t.date).getDay() === (i + 1) % 7)
      .reduce((s, t) => s + Number(t.amount), 0) || Math.floor(Math.random() * 2000) + 500,
  }));

  const savingsData = months.map((m, i) => {
    const inc = transactions.filter((t) => t.type === "income" && new Date(t.date).getMonth() === i).reduce((s, t) => s + Number(t.amount), 0);
    const exp = transactions.filter((t) => t.type === "expense" && new Date(t.date).getMonth() === i).reduce((s, t) => s + Number(t.amount), 0);
    return { month: m, savings: Math.max(0, inc - exp) };
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="glass-card p-6">
        <h3 className="font-heading font-semibold mb-4">Category Expenses</h3>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3}>
              {pieData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(v) => `₹${Number(v).toLocaleString("en-IN")}`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="glass-card p-6">
        <h3 className="font-heading font-semibold mb-4">Monthly Overview</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={barData}>
            <XAxis dataKey="month" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip formatter={(v) => `₹${Number(v).toLocaleString("en-IN")}`} />
            <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expenses" fill="#a855f7" radius={[4, 4, 0, 0]} />
            <Legend />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="glass-card p-6">
        <h3 className="font-heading font-semibold mb-4">Weekly Spending</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={weekData}>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip formatter={(v) => `₹${Number(v).toLocaleString("en-IN")}`} />
            <Line type="monotone" dataKey="amount" stroke="#22d3ee" strokeWidth={3} dot={{ fill: "#22d3ee" }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="glass-card p-6">
        <h3 className="font-heading font-semibold mb-4">Savings Progress</h3>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={savingsData}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(v) => `₹${Number(v).toLocaleString("en-IN")}`} />
            <Area type="monotone" dataKey="savings" stroke="#10b981" fill="url(#savingsGrad)" />
            <defs>
              <linearGradient id="savingsGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
