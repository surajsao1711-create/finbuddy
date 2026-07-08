"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/ui/page-transition";
import { BottomNav } from "@/components/ui/bottom-nav";
import { Card } from "@/components/ui/card";
import { ExpenseTile } from "@/components/ui/expense-tile";
import { Badge } from "@/components/ui/badge";
import { ProgressRing } from "@/components/ui/progress-ring";
import { useExpenseStore } from "@/store/expense-store";
import { budgetCategories } from "@/mock/goals";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { TrendingDown, TrendingUp, Calendar } from "lucide-react";

export default function BudgetPage() {
  const router = useRouter();
  const { getRecentExpenses, getMonthlyTotal } = useExpenseStore();
  const [filter, setFilter] = useState<"all" | "week" | "month">("month");
  
  const monthlyTotal = getMonthlyTotal();
  const budget = 55000;
  const remaining = budget - monthlyTotal;
  const percent = Math.round((monthlyTotal / budget) * 100);
  const allExpenses = getRecentExpenses(50);

  return (
    <PageTransition className="min-h-dvh pb-20 bg-surface dark:bg-navy">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <h1 className="text-2xl font-extrabold text-on-surface dark:text-white">Budget</h1>
        <p className="text-sm text-on-surface-variant mt-1">July 2026</p>
      </div>

      <div className="px-5 space-y-5">
        {/* Overview */}
        <Card variant="glass" className="text-center py-6">
          <ProgressRing progress={percent} size={100} strokeWidth={9} color={percent > 80 ? "#ba1a1a" : "#10b981"}>
            <div>
              <p className="text-xl font-extrabold text-on-surface dark:text-white">{percent}%</p>
              <p className="text-[9px] text-on-surface-variant">used</p>
            </div>
          </ProgressRing>
          <p className="text-lg font-bold text-on-surface dark:text-white mt-3">
            {formatCurrency(monthlyTotal)} spent
          </p>
          <p className="text-sm text-on-surface-variant">
            {formatCurrency(remaining)} remaining
          </p>
          <div className="flex justify-center gap-3 mt-3">
            <Badge variant={remaining > 0 ? "success" : "error"} size="lg">
              {remaining > 0 ? <TrendingDown size={12} /> : <TrendingUp size={12} />}
              {remaining > 0 ? "Under budget" : "Over budget"}
            </Badge>
          </div>
        </Card>

        {/* Category Bars */}
        <div>
          <h2 className="text-base font-bold text-on-surface dark:text-white mb-3">Categories</h2>
          <div className="space-y-2">
            {budgetCategories.slice(0, 5).map((cat) => {
              const catPercent = Math.round((cat.spent / cat.allocated) * 100);
              return (
                <div key={cat.category} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                  <span className="text-xs font-medium text-on-surface dark:text-white w-20 capitalize truncate">
                    {cat.category}
                  </span>
                  <div className="flex-1 h-2 bg-surface-container rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${Math.min(catPercent, 100)}%`, backgroundColor: cat.color }} />
                  </div>
                  <span className="text-xs text-on-surface-variant w-8 text-right">{catPercent}%</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Filter */}
        <div className="flex gap-2">
          {(["all", "week", "month"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-semibold transition-all",
                filter === f
                  ? "bg-primary-container text-white"
                  : "bg-surface-container-low dark:bg-navy-300 text-on-surface-variant"
              )}
            >
              {f === "all" ? "All" : f === "week" ? "This Week" : "This Month"}
            </button>
          ))}
        </div>

        {/* Transactions */}
        <div>
          <h2 className="text-base font-bold text-on-surface dark:text-white mb-3">Transactions</h2>
          <Card variant="glass" className="p-2">
            <div className="divide-y divide-surface-container-low/50">
              {allExpenses.slice(0, 20).map((expense) => (
                <ExpenseTile key={expense.id} expense={expense} />
              ))}
            </div>
          </Card>
        </div>
      </div>

      <BottomNav />
    </PageTransition>
  );
}
