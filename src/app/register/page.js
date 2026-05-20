"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useExpense } from "@/context/ExpenseContext";
import RupeeBackground from "@/components/RupeeBackground";
import { User, Mail, Lock } from "lucide-react";

export default function RegisterPage() {
  const { register } = useExpense();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) return setError("Passwords do not match");
    if (form.password.length < 4) return setError("Password must be at least 4 characters");
    register({ name: form.name, email: form.email, password: form.password });
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative py-12">
      <RupeeBackground />
      <div className="glass-card p-8 md:p-10 w-full max-w-md relative z-10">
        <h1 className="font-heading font-bold text-2xl mb-2">Create Account</h1>
        <p className="mb-6 text-sm" style={{ color: "var(--text-secondary)" }}>Start tracking your finances today — free forever.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { key: "name", label: "Full Name", icon: User, type: "text" },
            { key: "email", label: "Email", icon: Mail, type: "email" },
            { key: "password", label: "Password", icon: Lock, type: "password" },
            { key: "confirm", label: "Confirm Password", icon: Lock, type: "password" },
          ].map(({ key, label, icon: Icon, type }) => (
            <div key={key}>
              <label className="text-sm font-medium mb-1 block">{label}</label>
              <div className="relative">
                <Icon className="absolute left-3 top-3 opacity-40" size={18} />
                <input type={type} required value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none focus:border-emerald-500/50" />
              </div>
            </div>
          ))}
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button type="submit" className="btn-primary w-full">Create Account</button>
        </form>
        <p className="mt-6 text-center text-sm">
          Have an account? <Link href="/login" className="text-emerald-500 font-semibold">Login</Link>
        </p>
      </div>
    </div>
  );
}
