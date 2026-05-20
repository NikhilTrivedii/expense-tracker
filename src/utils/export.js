export function exportTransactionsCSV(transactions, categories) {
  const headers = ["Date", "Type", "Category", "Description", "Amount", "Payment", "Tags"];
  const rows = transactions.map((t) => {
    const cat = categories.find((c) => c.id === t.category)?.name || t.category;
    return [t.date, t.type, cat, t.description, t.amount, t.paymentMethod || "", (t.tags || []).join(";")];
  });
  const csv = [headers, ...rows].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
  downloadBlob(csv, "transactions.csv", "text/csv");
}

export function exportBudgetCSV(budgets, categories, transactions) {
  const now = new Date();
  const monthTx = transactions.filter((t) => {
    const d = new Date(t.date);
    return t.type === "expense" && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });
  const headers = ["Category", "Limit", "Spent", "Remaining", "Usage %"];
  const rows = budgets.map((b) => {
    const spent = monthTx.filter((t) => t.category === b.category).reduce((s, t) => s + Number(t.amount), 0);
    const cat = categories.find((c) => c.id === b.category)?.name || b.category;
    const rem = Math.max(0, b.limit - spent);
    const pct = b.limit ? Math.round((spent / b.limit) * 100) : 0;
    return [cat, b.limit, spent, rem, pct];
  });
  const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
  downloadBlob(csv, "budget-summary.csv", "text/csv");
}

function downloadBlob(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
