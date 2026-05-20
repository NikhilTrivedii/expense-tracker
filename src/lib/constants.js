export const DEFAULT_CATEGORIES = [
  { id: "food", name: "Food", icon: "🍔", color: "#f59e0b", type: "expense" },
  { id: "travel", name: "Travel", icon: "✈️", color: "#3b82f6", type: "expense" },
  { id: "shopping", name: "Shopping", icon: "🛍️", color: "#ec4899", type: "expense" },
  { id: "bills", name: "Bills", icon: "📄", color: "#6366f1", type: "expense" },
  { id: "entertainment", name: "Entertainment", icon: "🎬", color: "#8b5cf6", type: "expense" },
  { id: "healthcare", name: "Healthcare", icon: "🏥", color: "#ef4444", type: "expense" },
  { id: "education", name: "Education", icon: "📚", color: "#14b8a6", type: "expense" },
  { id: "salary", name: "Salary", icon: "💼", color: "#10b981", type: "income" },
  { id: "investments", name: "Investments", icon: "📈", color: "#22c55e", type: "income" },
  { id: "other", name: "Other", icon: "📦", color: "#64748b", type: "both" },
];

export const PAYMENT_METHODS = ["UPI", "Cash", "Card", "Net Banking", "Wallet"];
export const TX_TYPES = ["income", "expense", "investment", "transfer"];

export const DEMO_TRANSACTIONS = [
  { id: "t1", type: "income", amount: 75000, category: "salary", description: "Monthly Salary", date: "2026-05-01", paymentMethod: "Net Banking", notes: "", tags: ["salary"] },
  { id: "t2", type: "expense", amount: 450, category: "food", description: "Lunch & Groceries", date: "2026-05-18", paymentMethod: "UPI", notes: "", tags: ["daily"] },
  { id: "t3", type: "expense", amount: 1200, category: "travel", description: "Cab to office", date: "2026-05-17", paymentMethod: "UPI", notes: "", tags: [] },
  { id: "t4", type: "expense", amount: 2999, category: "shopping", description: "Amazon order", date: "2026-05-15", paymentMethod: "Card", notes: "", tags: ["online"] },
  { id: "t5", type: "expense", amount: 2500, category: "bills", description: "Electricity bill", date: "2026-05-10", paymentMethod: "UPI", notes: "", tags: ["recurring"] },
  { id: "t6", type: "expense", amount: 650, category: "entertainment", description: "Netflix + Spotify", date: "2026-05-05", paymentMethod: "Card", notes: "Subscription", tags: ["recurring"] },
  { id: "t7", type: "expense", amount: 850, category: "food", description: "Restaurant dinner", date: "2026-05-12", paymentMethod: "Card", notes: "", tags: [] },
  { id: "t8", type: "investment", amount: 10000, category: "investments", description: "SIP Mutual Fund", date: "2026-05-08", paymentMethod: "Net Banking", notes: "", tags: ["sip"] },
  { id: "t9", type: "expense", amount: 3200, category: "healthcare", description: "Doctor visit", date: "2026-05-03", paymentMethod: "Cash", notes: "", tags: [] },
  { id: "t10", type: "expense", amount: 1800, category: "education", description: "Online course", date: "2026-04-28", paymentMethod: "UPI", notes: "", tags: [] },
];

export const DEMO_BUDGETS = [
  { category: "food", limit: 8000 },
  { category: "travel", limit: 5000 },
  { category: "shopping", limit: 6000 },
  { category: "bills", limit: 4000 },
  { category: "entertainment", limit: 3000 },
];

export const DEMO_GOALS = [
  { id: "g1", title: "Vacation to Goa", target: 50000, saved: 22000, deadline: "2026-12-01", icon: "🏖️" },
  { id: "g2", title: "Emergency Fund", target: 100000, saved: 45000, deadline: "2027-06-01", icon: "🛡️" },
  { id: "g3", title: "New Laptop", target: 80000, saved: 35000, deadline: "2026-09-15", icon: "💻" },
];
