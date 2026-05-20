"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useExpense } from "@/context/ExpenseContext";
import RupeeBackground from "@/components/RupeeBackground";
import { Mail, Lock, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const { login } = useExpense();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(email, password)) router.push("/dashboard");
    else setError("Invalid credentials. Use any email & password (4+ chars) for demo.");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative">
      <div className="ambient-orb ambient-orb-1" />
      <RupeeBackground />
      <div className="glass-card p-8 md:p-10 w-full max-w-md relative z-10">
        <Link href="/" className="font-heading font-bold text-xl mb-2 block">
          Expense<span className="text-emerald-500">Tracker</span>
        </Link>
        <p className="mb-8 text-sm" style={{ color: "var(--text-secondary)" }}>Welcome back! Sign in to continue.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-1 block">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 opacity-40" size={18} />
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none focus:border-emerald-500/50" placeholder="you@email.com" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 opacity-40" size={18} />
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none focus:border-emerald-500/50" placeholder="••••••••" />
            </div>
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <div className="flex justify-between text-sm">
            <Link href="/forgot-password" className="text-emerald-500 hover:underline">Forgot password?</Link>
          </div>
          <button type="submit" className="btn-primary w-full">Sign In <ArrowRight size={18} /></button>
        </form>
        <p className="mt-6 text-center text-sm">
          No account? <Link href="/register" className="text-emerald-500 font-semibold">Register</Link>
        </p>
        <button type="button" onClick={() => { login("demo@expense.com", "demo1234"); router.push("/dashboard"); }} className="mt-4 w-full py-2 text-sm text-emerald-600 border border-emerald-500/30 rounded-xl hover:bg-emerald-500/10">
          Quick Demo Login
        </button>
      </div>
    </div>
  );
}
