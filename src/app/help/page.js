"use client";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import { HelpCircle, MessageSquare, BookOpen } from "lucide-react";

const faqs = [
  { q: "How do I add an expense?", a: "Tap the + button or go to Add Transaction. Use AI NLP: 'Spent ₹250 on lunch yesterday'." },
  { q: "How do budgets work?", a: "Set monthly limits per category. You'll get warnings at 80% and alerts at 100%." },
  { q: "Can I export data?", a: "Yes! Reports page supports CSV export and Print/PDF." },
  { q: "Is my data secure?", a: "Demo stores data locally in your browser. Production uses JWT + encrypted DB." },
];

export default function HelpPage() {
  return (
    <AppShell title="Help & Support">
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        {[
          { icon: BookOpen, title: "Documentation", desc: "Learn all features" },
          { icon: MessageSquare, title: "Live Chat", desc: "AI assistant bottom-left" },
          { icon: HelpCircle, title: "FAQ", desc: "Common questions" },
        ].map((item, i) => (
          <div key={i} className="glass-card p-6 text-center">
            <item.icon className="mx-auto text-emerald-500 mb-3" size={32} />
            <h3 className="font-semibold">{item.title}</h3>
            <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4 max-w-2xl">
        <h2 className="font-heading font-bold text-xl">FAQ</h2>
        {faqs.map((f, i) => (
          <details key={i} className="glass-card p-5 group">
            <summary className="font-semibold cursor-pointer list-none flex justify-between">
              {f.q}
              <span className="text-emerald-500 group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p className="mt-3 text-sm" style={{ color: "var(--text-secondary)" }}>{f.a}</p>
          </details>
        ))}
      </div>

      <div className="glass-card p-6 mt-10 max-w-md">
        <h3 className="font-semibold mb-2">Contact Support</h3>
        <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>support@expensetracker.app</p>
        <Link href="/dashboard" className="btn-primary text-sm">Back to Dashboard</Link>
      </div>
    </AppShell>
  );
}
