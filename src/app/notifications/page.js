"use client";
import AuthGuard from "@/components/AuthGuard";
import AppShell from "@/components/AppShell";
import { useExpense } from "@/context/ExpenseContext";
import { Bell, AlertTriangle, CheckCircle, Info } from "lucide-react";

const icons = { danger: AlertTriangle, warning: AlertTriangle, success: CheckCircle, info: Info };

function NotificationsContent() {
  const { notifications, markNotifRead, addNotification } = useExpense();

  const seedDemo = () => {
    addNotification({ title: "Payment Reminder", message: "Electricity bill due in 2 days", type: "warning" });
    addNotification({ title: "Subscription", message: "Netflix renews tomorrow — ₹649", type: "info" });
  };

  return (
    <AppShell title="Notifications Center">
      <button type="button" onClick={seedDemo} className="btn-outline mb-6 text-sm">+ Add Demo Alerts</button>
      <div className="space-y-3">
        {notifications.length === 0 && (
          <p className="text-center py-12 opacity-60">No notifications yet. Budget alerts will appear here.</p>
        )}
        {notifications.map((n) => {
          const Icon = icons[n.type] || Bell;
          return (
            <div
              key={n.id}
              onClick={() => markNotifRead(n.id)}
              className={`glass-card p-5 flex gap-4 cursor-pointer ${n.read ? "opacity-60" : ""}`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                n.type === "danger" ? "budget-danger" : n.type === "warning" ? "budget-warning" : "budget-safe"
              }`}>
                <Icon size={20} />
              </div>
              <div>
                <p className="font-semibold">{n.title}</p>
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{n.message}</p>
                <p className="text-xs mt-1 opacity-50">{new Date(n.time).toLocaleString()}</p>
              </div>
            </div>
          );
        })}
      </div>
    </AppShell>
  );
}

export default function NotificationsPage() {
  return <AuthGuard><NotificationsContent /></AuthGuard>;
}
