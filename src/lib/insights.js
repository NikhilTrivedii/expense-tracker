export function generateInsights({ transactions, budgets, categories }) {
  const insights = [];
  const now = new Date();
  const thisMonth = now.getMonth();
  const thisYear = now.getFullYear();

  const monthTx = transactions.filter((t) => {
    const d = new Date(t.date);
    return d.getMonth() === thisMonth && d.getFullYear() === thisYear;
  });

  const lastMonthTx = transactions.filter((t) => {
    const d = new Date(t.date);
    const lm = thisMonth === 0 ? 11 : thisMonth - 1;
    const ly = thisMonth === 0 ? thisYear - 1 : thisYear;
    return d.getMonth() === lm && d.getFullYear() === ly;
  });

  const sumByCat = (txs, cat) =>
    txs.filter((t) => t.type === "expense" && t.category === cat).reduce((s, t) => s + Number(t.amount), 0);

  const foodThis = sumByCat(monthTx, "food");
  const foodLast = sumByCat(lastMonthTx, "food");
  if (foodLast > 0 && foodThis > foodLast) {
    const pct = Math.round(((foodThis - foodLast) / foodLast) * 100);
    insights.push({ type: "warning", text: `Food spending increased by ${pct}% this month` });
  }

  budgets.forEach((b) => {
    const spent = sumByCat(monthTx, b.category);
    const pct = b.limit ? (spent / b.limit) * 100 : 0;
    const catName = categories.find((c) => c.id === b.category)?.name || b.category;
    if (pct >= 100) insights.push({ type: "danger", text: `You exceeded your ${catName} budget!` });
    else if (pct >= 80) insights.push({ type: "warning", text: `You are close to exceeding your ${catName} budget (${Math.round(pct)}% used)` });
  });

  const incomeThis = monthTx.filter((t) => t.type === "income").reduce((s, t) => s + Number(t.amount), 0);
  const expenseThis = monthTx.filter((t) => t.type === "expense").reduce((s, t) => s + Number(t.amount), 0);
  const incomeLast = lastMonthTx.filter((t) => t.type === "income").reduce((s, t) => s + Number(t.amount), 0);
  const expenseLast = lastMonthTx.filter((t) => t.type === "expense").reduce((s, t) => s + Number(t.amount), 0);
  const savingsThis = incomeThis - expenseThis;
  const savingsLast = incomeLast - expenseLast;
  if (savingsThis > savingsLast && savingsLast > 0) {
    insights.push({ type: "success", text: "Your savings improved compared to last month 🎉" });
  }
  if (expenseThis > incomeThis * 0.9 && incomeThis > 0) {
    insights.push({ type: "danger", text: "Spending is over 90% of income — consider reviewing budgets" });
  }
  if (insights.length === 0) {
    insights.push({ type: "success", text: "You're on track! Keep monitoring your daily expenses." });
  }
  return insights.slice(0, 5);
}

export function parseNaturalLanguage(input) {
  const lower = input.toLowerCase();
  const amountMatch = input.match(/₹?\s*(\d+(?:\.\d+)?)/i) || input.match(/(\d+(?:\.\d+)?)\s*(?:rs|rupees?|inr)/i);
  const amount = amountMatch ? parseFloat(amountMatch[1]) : null;
  let category = "other";
  if (/lunch|food|dinner|grocery|restaurant/i.test(lower)) category = "food";
  else if (/travel|cab|uber|flight/i.test(lower)) category = "travel";
  else if (/shop|amazon|flipkart/i.test(lower)) category = "shopping";
  else if (/bill|electric|rent/i.test(lower)) category = "bills";
  const yesterday = /yesterday/i.test(lower);
  const date = yesterday
    ? new Date(Date.now() - 86400000).toISOString().split("T")[0]
    : new Date().toISOString().split("T")[0];
  const desc = input.replace(/spent|₹|\d+/gi, "").trim() || "Quick entry";
  if (!amount) return null;
  return { type: "expense", amount, category, description: desc, date, paymentMethod: "UPI", notes: "AI parsed", tags: ["nlp"] };
}
