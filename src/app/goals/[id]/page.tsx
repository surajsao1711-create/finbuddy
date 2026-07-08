"use client";

import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/ui/page-transition";
import { Card } from "@/components/ui/card";
import { ProgressRing } from "@/components/ui/progress-ring";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useUserStore } from "@/store/user-store";
import { formatCurrency } from "@/lib/utils";
import { ArrowLeft, CheckCircle2, Circle, Plus, Calendar } from "lucide-react";
import { format } from "date-fns";

export default function GoalDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { goals, updateGoalProgress } = useUserStore();
  const goal = goals.find((g) => g.id === id);

  if (!goal) {
    return (
      <div className="min-h-dvh flex items-center justify-center">
        <p>Goal not found</p>
      </div>
    );
  }

  const progress = Math.round((goal.currentAmount / goal.targetAmount) * 100);
  const remaining = goal.targetAmount - goal.currentAmount;
  const daysLeft = Math.max(0, Math.ceil((goal.deadline.getTime() - Date.now()) / 86400000));

  return (
    <PageTransition className="min-h-dvh pb-6 bg-surface dark:bg-navy">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="p-1" aria-label="Go back">
            <ArrowLeft size={22} className="text-on-surface dark:text-white" />
          </button>
          <h1 className="text-xl font-extrabold text-on-surface dark:text-white">
            {goal.emoji} {goal.title}
          </h1>
        </div>
      </div>

      <div className="px-5 space-y-5">
        {/* Progress Overview */}
        <Card variant="glass" className="flex flex-col items-center text-center py-8">
          <ProgressRing progress={progress} size={120} strokeWidth={10}>
            <div>
              <p className="text-2xl font-extrabold text-on-surface dark:text-white">{progress}%</p>
              <p className="text-[10px] text-on-surface-variant">completed</p>
            </div>
          </ProgressRing>
          <p className="text-2xl font-extrabold text-on-surface dark:text-white mt-4">
            {formatCurrency(goal.currentAmount)}
          </p>
          <p className="text-sm text-on-surface-variant">
            of {formatCurrency(goal.targetAmount)} target
          </p>
          <div className="flex items-center gap-4 mt-4">
            <Badge variant="default" size="lg">
              <Calendar size={12} /> {daysLeft} days left
            </Badge>
            <Badge variant="tertiary" size="lg">
              {formatCurrency(remaining)} to go
            </Badge>
          </div>
        </Card>

        {/* Add Savings */}
        <Button
          size="xl"
          className="w-full"
          onClick={() => updateGoalProgress(goal.id, 5000)}
        >
          <Plus size={18} /> Add ₹5,000 to this goal
        </Button>

        {/* Milestones */}
        <div>
          <h2 className="text-base font-bold text-on-surface dark:text-white mb-3">Milestones</h2>
          <div className="space-y-3">
            {goal.milestones.map((milestone, i) => (
              <motion.div
                key={milestone.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3"
              >
                {milestone.reached ? (
                  <CheckCircle2 size={22} className="text-primary-container shrink-0" />
                ) : (
                  <Circle size={22} className="text-outline-variant shrink-0" />
                )}
                <div className="flex-1">
                  <p className={`text-sm font-semibold ${milestone.reached ? "text-on-surface dark:text-white" : "text-on-surface-variant"}`}>
                    {milestone.title}
                  </p>
                  {milestone.reachedAt && (
                    <p className="text-xs text-primary-container">
                      Reached {format(milestone.reachedAt, "MMM d, yyyy")}
                    </p>
                  )}
                </div>
                <span className={`text-sm font-bold ${milestone.reached ? "text-primary-container" : "text-on-surface-variant"}`}>
                  {formatCurrency(milestone.amount)}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
