"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/ui/page-transition";
import { Card } from "@/components/ui/card";
import { ProgressRing } from "@/components/ui/progress-ring";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useUserStore } from "@/store/user-store";
import { islands } from "@/mock/goals";
import { formatCompactCurrency } from "@/lib/utils";
import { ArrowLeft, Lock, Waves } from "lucide-react";

export default function IslandsPage() {
  const router = useRouter();
  const { goals } = useUserStore();

  return (
    <PageTransition className="min-h-dvh pb-6 bg-gradient-to-b from-sky-50/50 to-surface dark:from-navy dark:to-navy">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="p-1" aria-label="Go back">
            <ArrowLeft size={22} className="text-on-surface dark:text-white" />
          </button>
          <div>
            <h1 className="text-xl font-extrabold text-on-surface dark:text-white">Your Savings Islands</h1>
            <p className="text-xs text-on-surface-variant">Watch your goals come to life</p>
          </div>
        </div>
      </div>

      {/* Ocean Map */}
      <div className="px-5 mb-6">
        <div className="relative w-full h-64 rounded-3xl bg-gradient-to-br from-sky-100 via-blue-50 to-cyan-100 dark:from-sky-900/30 dark:via-blue-900/20 dark:to-cyan-900/30 overflow-hidden border border-sky-200/50 dark:border-sky-800/30">
          {/* Waves decoration */}
          <div className="absolute bottom-0 left-0 right-0 opacity-30">
            <Waves className="w-full text-sky-300" />
          </div>
          
          {/* Islands */}
          {islands.map((island, i) => (
            <motion.div
              key={island.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.15, type: "spring" }}
              className="absolute"
              style={{ left: `${island.position.x}%`, top: `${island.position.y}%`, transform: "translate(-50%, -50%)" }}
            >
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2 + i * 0.3, repeat: Infinity }}
                className={`flex flex-col items-center ${!island.unlocked ? "opacity-50" : ""}`}
              >
                <div className="w-12 h-12 rounded-full bg-white/80 dark:bg-navy-300/80 shadow-lg flex items-center justify-center backdrop-blur-sm border border-white/50">
                  {island.unlocked ? (
                    <span className="text-xl">{island.emoji}</span>
                  ) : (
                    <Lock size={16} className="text-on-surface-variant" />
                  )}
                </div>
                <span className="text-[9px] font-bold mt-1 text-on-surface dark:text-white bg-white/70 dark:bg-navy-300/70 px-1.5 py-0.5 rounded-full backdrop-blur-sm">
                  {island.progress}%
                </span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Island List */}
      <div className="px-5 space-y-3">
        <h2 className="text-base font-bold text-on-surface dark:text-white">Island Progress</h2>
        {islands.map((island) => {
          const goal = goals.find((g) => g.id === island.goalId);
          return (
            <Card key={island.id} variant="glass" className="p-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${island.unlocked ? "bg-primary-container/10" : "bg-surface-container"}`}>
                  {island.unlocked ? island.emoji : "🔒"}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-sm text-on-surface dark:text-white">{island.name}</p>
                  {goal && (
                    <p className="text-xs text-on-surface-variant">
                      {formatCompactCurrency(goal.currentAmount)} / {formatCompactCurrency(goal.targetAmount)}
                    </p>
                  )}
                </div>
                <ProgressRing progress={island.progress} size={40} strokeWidth={4}>
                  <span className="text-[9px] font-bold">{island.progress}%</span>
                </ProgressRing>
              </div>
            </Card>
          );
        })}
      </div>
    </PageTransition>
  );
}
