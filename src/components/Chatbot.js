"use client";
import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Mic } from "lucide-react";
import { useExpense } from "@/context/ExpenseContext";
import { parseNaturalLanguage } from "@/lib/insights";
import { formatINR, calcSummary } from "@/lib/finance";

export default function Chatbot() {
  const { transactions, addTransaction, insights } = useExpense();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: "bot", content: "Hi! I'm your Expense AI assistant. Ask about spending, budgets, or say: 'Spent ₹250 on lunch yesterday'" },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((m) => [...m, { role: "user", content: userMsg }]);

    setTimeout(() => {
      let reply = "";
      const lower = userMsg.toLowerCase();
      const parsed = parseNaturalLanguage(userMsg);
      if (parsed) {
        addTransaction(parsed);
        reply = `Added expense of ${formatINR(parsed.amount)} for ${parsed.description}.`;
      } else if (lower.includes("balance") || lower.includes("summary")) {
        const s = calcSummary(transactions);
        reply = `Balance: ${formatINR(s.balance)} | Income: ${formatINR(s.income)} | Expenses: ${formatINR(s.expenses)}`;
      } else if (lower.includes("insight") || lower.includes("tip")) {
        reply = insights.map((i) => i.text).join(" ") || "You're doing great!";
      } else if (lower.includes("budget")) {
        reply = "Visit Budget Management to set category limits and get 80%/100% alerts.";
      } else if (lower.includes("export") || lower.includes("csv")) {
        reply = "Go to Reports & Analytics to export transactions or budget summaries as CSV.";
      } else {
        reply = "I can help track expenses, show summaries, parse natural language entries, and share insights. Try: 'How much did I spend on food?'";
      }
      setMessages((m) => [...m, { role: "bot", content: reply }]);
    }, 400);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="fixed bottom-24 md:bottom-8 left-6 z-50 w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-xl shadow-purple-500/30 flex items-center justify-center hover:scale-105 transition-transform"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {open && (
        <div className="fixed bottom-40 md:bottom-24 left-4 md:left-6 z-50 w-[calc(100%-2rem)] max-w-sm glass-card overflow-hidden flex flex-col shadow-2xl" style={{ height: "420px" }}>
          <div className="p-4 border-b border-white/10 bg-gradient-to-r from-emerald-500/10 to-purple-500/10">
            <p className="font-heading font-bold text-sm">AI Finance Assistant</p>
            <p className="text-xs opacity-60">Voice & NLP supported</p>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-sm">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] px-3 py-2 rounded-2xl ${msg.role === "user" ? "bg-emerald-500 text-white" : "bg-white/10"}`}>
                  {msg.content}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>
          <div className="p-3 border-t border-white/10 flex gap-2">
            <button type="button" className="p-2 rounded-xl bg-white/5" title="Voice (demo)" onClick={() => setInput("Spent ₹250 on lunch yesterday")}>
              <Mic size={18} />
            </button>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask or add expense..."
              className="flex-1 bg-white/5 rounded-xl px-3 py-2 text-sm outline-none border border-white/10 focus:border-emerald-500/50"
            />
            <button type="button" onClick={handleSend} className="p-2 rounded-xl bg-emerald-500 text-white">
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
