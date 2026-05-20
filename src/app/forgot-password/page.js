"use client";
import { useState } from "react";
import Link from "next/link";
import RupeeBackground from "@/components/RupeeBackground";
import { Mail, CheckCircle } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative">
      <RupeeBackground />
      <div className="glass-card p-8 w-full max-w-md relative z-10 text-center">
        {sent ? (
          <>
            <CheckCircle className="mx-auto text-emerald-500 mb-4" size={48} />
            <h1 className="font-heading font-bold text-xl mb-2">Check your email</h1>
            <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>Reset link sent to {email} (demo mode — no real email).</p>
            <Link href="/login" className="btn-primary">Back to Login</Link>
          </>
        ) : (
          <>
            <h1 className="font-heading font-bold text-2xl mb-2">Forgot Password?</h1>
            <p className="mb-6 text-sm" style={{ color: "var(--text-secondary)" }}>Enter your email to receive a reset link.</p>
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4 text-left">
              <div className="relative">
                <Mail className="absolute left-3 top-3 opacity-40" size={18} />
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none" placeholder="you@email.com" />
              </div>
              <button type="submit" className="btn-primary w-full">Send Reset Link</button>
            </form>
            <Link href="/login" className="inline-block mt-4 text-sm text-emerald-500">← Back to login</Link>
          </>
        )}
      </div>
    </div>
  );
}
