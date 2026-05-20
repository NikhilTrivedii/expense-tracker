"use client";
import { Moon, Sun } from "lucide-react";
import { useExpense } from "@/context/ExpenseContext";

export default function ThemeToggle() {
  const { theme, setTheme } = useExpense();
  return (
    <button
      type="button"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="w-10 h-10 rounded-xl glass-card flex items-center justify-center hover:scale-105 transition-transform"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-indigo-600" />}
    </button>
  );
}
