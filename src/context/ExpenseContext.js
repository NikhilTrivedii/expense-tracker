"use client";
import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { DEFAULT_CATEGORIES, DEMO_TRANSACTIONS, DEMO_BUDGETS, DEMO_GOALS } from "@/lib/constants";
import { generateInsights } from "@/lib/insights";

const ExpenseContext = createContext(null);
const KEYS = {
  user: "et_user",
  auth: "et_auth",
  tx: "et_transactions",
  budgets: "et_budgets",
  goals: "et_goals",
  categories: "et_categories",
  notifications: "et_notifications",
  theme: "et_theme",
  recurring: "et_recurring",
};

function load(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}

function save(key, data) {
  if (typeof window !== "undefined") localStorage.setItem(key, JSON.stringify(data));
}

export function ExpenseProvider({ children }) {
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState(null);
  const [isAuth, setIsAuth] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [goals, setGoals] = useState([]);
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [notifications, setNotifications] = useState([]);
  const [theme, setTheme] = useState("light");
  const [recurring, setRecurring] = useState([]);

  useEffect(() => {
    setUser(load(KEYS.user, null));
    setIsAuth(load(KEYS.auth, false));
    setTransactions(load(KEYS.tx, DEMO_TRANSACTIONS));
    setBudgets(load(KEYS.budgets, DEMO_BUDGETS));
    setGoals(load(KEYS.goals, DEMO_GOALS));
    setCategories(load(KEYS.categories, DEFAULT_CATEGORIES));
    setNotifications(load(KEYS.notifications, []));
    setTheme(load(KEYS.theme, "light"));
    setRecurring(load(KEYS.recurring, []));
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.classList.toggle("dark", theme === "dark");
    save(KEYS.theme, theme);
  }, [theme, mounted]);

  const persist = useCallback(() => {
    save(KEYS.user, user);
    save(KEYS.auth, isAuth);
    save(KEYS.tx, transactions);
    save(KEYS.budgets, budgets);
    save(KEYS.goals, goals);
    save(KEYS.categories, categories);
    save(KEYS.notifications, notifications);
    save(KEYS.recurring, recurring);
  }, [user, isAuth, transactions, budgets, goals, categories, notifications, recurring]);

  useEffect(() => {
    if (mounted) persist();
  }, [mounted, persist]);

  const addNotification = (n) => setNotifications((prev) => [{ id: Date.now().toString(), read: false, time: new Date().toISOString(), ...n }, ...prev].slice(0, 50));

  const register = ({ name, email, password }) => {
    const u = { name, email, password, verified: true, avatar: null, createdAt: new Date().toISOString() };
    setUser(u);
    setIsAuth(true);
    addNotification({ title: "Welcome!", message: `Account created for ${name}. Start tracking expenses!`, type: "success" });
    return true;
  };

  const login = (email, password) => {
    const stored = load(KEYS.user, null);
    if (stored && stored.email === email && stored.password === password) {
      setUser(stored);
      setIsAuth(true);
      return true;
    }
    if (email && password.length >= 4) {
      const u = stored || { name: email.split("@")[0], email, password, verified: true };
      setUser(u);
      setIsAuth(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuth(false);
    save(KEYS.auth, false);
  };

  const addTransaction = (tx) => {
    const item = { ...tx, id: `t${Date.now()}`, amount: Number(tx.amount) };
    setTransactions((prev) => [item, ...prev]);
    if (tx.type === "expense") {
      const b = budgets.find((x) => x.category === tx.category);
      if (b) {
        const now = new Date();
        const spent = [...transactions, item]
          .filter((t) => t.type === "expense" && t.category === tx.category)
          .filter((t) => {
            const d = new Date(t.date);
            return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
          })
          .reduce((s, t) => s + Number(t.amount), 0);
        const pct = (spent / b.limit) * 100;
        if (pct >= 100) addNotification({ title: "Budget Exceeded", message: `${tx.category} budget limit reached!`, type: "danger" });
        else if (pct >= 80) addNotification({ title: "Budget Warning", message: `${tx.category} budget at ${Math.round(pct)}%`, type: "warning" });
      }
    }
    return item;
  };

  const deleteTransaction = (id) => setTransactions((prev) => prev.filter((t) => t.id !== id));

  const updateBudget = (category, limit) => {
    setBudgets((prev) => {
      const exists = prev.find((b) => b.category === category);
      if (exists) return prev.map((b) => (b.category === category ? { ...b, limit: Number(limit) } : b));
      return [...prev, { category, limit: Number(limit) }];
    });
  };

  const addCategory = (cat) => setCategories((prev) => [...prev, { ...cat, id: `custom_${Date.now()}` }]);

  const addGoal = (goal) => setGoals((prev) => [...prev, { ...goal, id: `g${Date.now()}`, saved: Number(goal.saved) || 0, target: Number(goal.target) }]);

  const updateGoal = (id, updates) => setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, ...updates } : g)));

  const markNotifRead = (id) => setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));

  const insights = generateInsights({ transactions, budgets, categories });

  return (
    <ExpenseContext.Provider
      value={{
        mounted,
        user,
        isAuth,
        transactions,
        budgets,
        goals,
        categories,
        notifications,
        theme,
        recurring,
        insights,
        setTheme,
        register,
        login,
        logout,
        addTransaction,
        deleteTransaction,
        updateBudget,
        addCategory,
        addGoal,
        updateGoal,
        addNotification,
        markNotifRead,
        setTransactions,
        setBudgets,
        setRecurring,
        setUser,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}

export const useExpense = () => useContext(ExpenseContext);
