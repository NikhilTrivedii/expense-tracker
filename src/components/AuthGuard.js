"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useExpense } from "@/context/ExpenseContext";

export default function AuthGuard({ children, requireAuth = false }) {
  const { isAuth, mounted } = useExpense();
  const router = useRouter();

  useEffect(() => {
    if (requireAuth && mounted && !isAuth) router.replace("/login");
  }, [mounted, isAuth, router, requireAuth]);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
      </div>
    );
  }
  if (requireAuth && !isAuth) return null;
  return children;
}
