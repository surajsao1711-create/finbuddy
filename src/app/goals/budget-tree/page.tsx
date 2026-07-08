"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/ui/page-transition";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { budgetCategories } from "@/mock/goals";
import { formatCurrency } from "@/lib/utils";
import { ArrowLeft, TreePine } from "lucide-react";

export default function BudgetTreePage() {
  const router = useRouter();
  const totalAllocated = budgetCategories.reduce((s, c) => s + c.allocated, 0);
  const totalSpent = budgetCategories.reduce((s, c) => s + c.spent, 0);
  const healthPercent = Math.round(((totalAllocated - totalSpent) / totalAllocated) * 100);

  return (
    <PageTransition className="min-h-dvh pb-6 bg-surface dark:bg-navy">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="p-1" aria-label="Go back">
            <ArrowLeft size={22} className="text-on-surface dark:text-white" />
          </button>
          <h1 className="text-xl font-extrabold text-on-surface dark:text-white">Your Budget Tree</h1>
        </div>
      </div>

      <div className="px-5 space-y-5">
        {/* Tree Visual */}
        <Card variant="glass" className="flex flex-col items-center py-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.4 }}
            className="relative"
          >
            <div className="w-32 h-32 rounded-full bg-primary-container/10 flex items-center justify-center">
              <TreePine size={64} className="text-primary-container" />
            </div>
            {/* Growth rings */}
            {[1, 2, 3].map((ring) => (
              <motion.div
                key={ring}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.2 }}
                transition={{ delay: ring * 0.2 }}
                className="absolute inset-0 rounded-full border-2 border-primary-container"
                style={{ transform: `scale(${1 + ring * 0.2})` }}
              />
            ))}
          </motion.div>
          <p className="text-2xl font-extrabold text-on-surface dark:text-white mt-4">
            {healthPercent}% Healthy
          </p>
          <p className="text-sm text-on-surface-variant">
            {formatCurrency(totalAllocated - totalSpent)} remaining this month
          </p>
          <Badge variant="success" className="mt-2">Budget is on track 🌱</Badge>
        </Card>

        {/* Category Breakdown */}
        <h2 className="text-base font-bold text-on-surface dark:text-white">Branch Breakdown</h2>
        <div className="space-y-3">
          {budgetCategories.map((cat, i) => {
            const percent = Math.round((cat.spent / cat.allocated) * 100);
            const isOver = percent > 90;
            return (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card variant="glass" className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: cat.color }}
                      />
                      <span className="text-sm font-semibold text-on-surface dark:text-white capitalize">
                        {cat.category}
                      </span>
                    </div>
                    <span className={`text-xs font-bold ${isOver ? "text-error" : "text-on-surface-variant"}`}>
                      {formatCurrency(cat.spent)} / {formatCurrency(cat.allocated)}
                    </span>
                  </div>
                  <div className="h-2 bg-surface-container rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(percent, 100)}%` }}
                      transition={{ duration: 0.6, delay: i * 0.05 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: isOver ? "#ba1a1a" : cat.color }}
                    />
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </PageTransition>
  );
}
