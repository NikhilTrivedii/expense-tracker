"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import RupeeBackground from "@/components/RupeeBackground";
import ThemeToggle from "@/components/ThemeToggle";
import AnimatedCounter from "@/components/AnimatedCounter";
import { Wallet, PieChart, Shield, Sparkles, TrendingUp, ArrowRight } from "lucide-react";

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)", transition: `all 0.7s ease ${delay}ms` }}>
      {children}
    </div>
  );
}

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const features = [
    { icon: Wallet, title: "Daily Tracking", desc: "Log income, expenses, investments & transfers in seconds." },
    { icon: PieChart, title: "Smart Budgets", desc: "Category limits with 80% warnings and 100% danger alerts." },
    { icon: TrendingUp, title: "Rich Analytics", desc: "Pie charts, bar graphs, weekly trends & savings progress." },
    { icon: Shield, title: "Secure & Private", desc: "JWT-ready auth flow with hashed passwords (demo local)." },
    { icon: Sparkles, title: "AI Insights", desc: "NLP expense entry & spending habit predictions." },
  ];

  return (
    <>
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />
      <div className="ambient-orb ambient-orb-3" />
      <div className="fintech-grid" />
      <div className="scan-line" />
      <RupeeBackground />

      <nav className="glass-nav fixed top-0 left-0 right-0 z-50" style={{ padding: scrollY > 50 ? "10px 0" : "16px 0" }}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="font-heading font-bold text-lg">
            Expense<span className="text-emerald-500">Tracker</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm" style={{ color: "var(--text-secondary)" }}>Features</a>
            <a href="#how" className="text-sm" style={{ color: "var(--text-secondary)" }}>How it works</a>
            <ThemeToggle />
            <Link href="/login" className="text-sm font-medium">Login</Link>
            <Link href="/register" className="btn-primary text-sm !py-2.5 !px-6">Get Started</Link>
          </div>
          <div className="md:hidden flex gap-2">
            <ThemeToggle />
            <Link href="/register" className="btn-primary text-sm !py-2 !px-4">Start</Link>
          </div>
        </div>
      </nav>

      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 pt-28 pb-20">
        <div className="section-badge mb-6">₹ Smart Finance Platform</div>
        <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 max-w-4xl">
          Track Every Rupee.
          <br />
          <span className="gradient-text">Build Wealth Smarter.</span>
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mb-10" style={{ color: "var(--text-secondary)" }}>
          Premium personal finance management — budgets, goals, analytics & AI insights in one beautiful fintech experience.
        </p>
        <div className="flex flex-wrap gap-4 justify-center mb-16">
          <Link href="/register" className="btn-primary text-lg">Start Free <ArrowRight size={20} /></Link>
          <Link href="/dashboard" className="btn-outline text-lg">View Demo Dashboard</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl w-full">
          {[
            { v: 50000, s: "+", l: "Users" },
            { v: 12, s: "", l: "Categories" },
            { v: 99, s: "%", l: "Uptime" },
            { v: 24, s: "/7", l: "Tracking" },
          ].map((st, i) => (
            <div key={i} className="glass-card p-5">
              <div className="text-2xl md:text-3xl font-bold text-emerald-500">
                <AnimatedCounter end={st.v} suffix={st.s} />
              </div>
              <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>{st.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <Reveal className="text-center mb-16">
          <div className="section-badge mb-4">Features</div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold">Everything You Need</h2>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="glass-card p-8 h-full">
                <f.icon className="text-emerald-500 mb-4" size={32} />
                <h3 className="font-heading font-bold text-xl mb-2">{f.title}</h3>
                <p style={{ color: "var(--text-secondary)" }}>{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="how" className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <h2 className="font-heading text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {["Sign up & set budgets", "Add transactions daily", "Get insights & export reports"].map((step, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="glass-card p-8 text-center">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-purple-500 text-white font-bold text-xl flex items-center justify-center mx-auto mb-4">
                  {i + 1}
                </div>
                <p className="font-semibold">{step}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative z-10 text-center py-24 px-6">
        <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">Ready to master your money?</h2>
        <Link href="/register" className="btn-primary text-lg">Create Free Account</Link>
      </section>

      <footer className="relative z-10 border-t border-white/10 py-8 text-center text-sm" style={{ color: "var(--text-muted)" }}>
        © 2026 Expense Tracker — Built for smart personal finance
      </footer>
    </>
  );
}
