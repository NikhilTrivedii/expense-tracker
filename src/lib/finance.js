export function calcSummary(transactions) {
  const income = transactions.filter((t) => t.type === "income").reduce((s, t) => s + Number(t.amount), 0);
  const expenses = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + Number(t.amount), 0);
  const investments = transactions.filter((t) => t.type === "investment").reduce((s, t) => s + Number(t.amount), 0);
  const savings = income - expenses;
  const balance = income - expenses - investments;
  return { income, expenses, investments, savings, balance };
}

export function getMonthExpenses(transactions, month, year) {
  return transactions
    .filter((t) => {
      const d = new Date(t.date);
      return t.type === "expense" && d.getMonth() === month && d.getFullYear() === year;
    })
    .reduce((s, t) => s + Number(t.amount), 0);
}

export function categoryTotals(transactions, type = "expense") {
  const map = {};
  transactions
    .filter((t) => t.type === type)
    .forEach((t) => {
      map[t.category] = (map[t.category] || 0) + Number(t.amount);
    });
  return map;
}

export function budgetStatus(spent, limit) {
  const pct = limit ? (spent / limit) * 100 : 0;
  if (pct >= 100) return "danger";
  if (pct >= 80) return "warning";
  return "safe";
}

export function formatINR(n) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n || 0);
}
