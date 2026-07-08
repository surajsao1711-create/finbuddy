"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/ui/page-transition";
import { BottomNav } from "@/components/ui/bottom-nav";
import { Card } from "@/components/ui/card";
import { ProgressRing } from "@/components/ui/progress-ring";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useUserStore } from "@/store/user-store";
import { formatCurrency, formatCompactCurrency } from "@/lib/utils";
import { islands } from "@/mock/goals";
import { Plus, Map, TreePine, ArrowRight } from "lucide-react";

export default function GoalsPage() {
  const router = useRouter();
  const { goals } = useUserStore();

  return (
    <PageTransition className="min-h-dvh pb-20 bg-surface dark:bg-navy">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-extrabold text-on-surface dark:text-white">Your Goals</h1>
          <Button size="icon-sm" variant="outline" onClick={() => router.push("/goals/new")}>
            <Plus size={18} />
          </Button>
        </div>
      </div>

      <div className="px-5 space-y-5">
        {/* Islands Preview */}
        <Card
          variant="glass"
          className="cursor-pointer overflow-hidden relative"
          onClick={() => router.push("/goals/islands")}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-secondary-container/20 flex items-center justify-center">
                <Map size={20} className="text-secondary" />
              </div>
              <div>
                <p className="font-bold text-sm text-on-surface dark:text-white">Savings Islands</p>
                <p className="text-xs text-on-surface-variant">{islands.filter(i => i.unlocked).length} islands unlocked</p>
              </div>
            </div>
            <ArrowRight size={18} className="text-on-surface-variant" />
          </div>
          {/* Mini island preview */}
          <div className="mt-3 flex gap-2">
            {islands.slice(0, 4).map((island) => (
              <div
                key={island.id}
                className="flex-1 text-center p-2 rounded-lg bg-surface-container-low/50"
              >
                <span className="text-lg">{island.emoji}</span>
                <p className="text-[10px] font-medium text-on-surface-variant mt-0.5">{island.progress}%</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Budget Tree Link */}
        <Card
          variant="glass"
          className="cursor-pointer"
          onClick={() => router.push("/goals/budget-tree")}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-container/20 flex items-center justify-center">
              <TreePine size={20} className="text-primary-container" />
            </div>
            <div className="flex-1">
              <p className="font-bold text-sm text-on-surface dark:text-white">Budget Tree</p>
              <p className="text-xs text-on-surface-variant">Watch your budget grow</p>
            </div>
            <ArrowRight size={18} className="text-on-surface-variant" />
          </div>
        </Card>

        {/* Goal Cards */}
        <h2 className="text-base font-bold text-on-surface dark:text-white">Active Goals</h2>
        {goals.map((goal, i) => {
          const progress = Math.round((goal.currentAmount / goal.targetAmount) * 100);
          return (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Card
                variant="glass"
                className="cursor-pointer"
                onClick={() => router.push(`/goals/${goal.id}`)}
              >
                <div className="flex items-center gap-3">
                  <ProgressRing progress={progress} size={56} strokeWidth={5}>
                    <span className="text-xl">{goal.emoji}</span>
                  </ProgressRing>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm text-on-surface dark:text-white truncate">
                      {goal.title}
                    </p>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      {formatCompactCurrency(goal.currentAmount)} of {formatCompactCurrency(goal.targetAmount)}
                    </p>
                    <div className="mt-2 h-1.5 bg-surface-container rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.8, delay: i * 0.1 }}
                        className="h-full rounded-full gradient-primary"
                      />
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <Badge variant="default" size="sm">{progress}%</Badge>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <BottomNav />
    </PageTransition>
  );
}
