"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { PageTransition } from "@/components/ui/page-transition";
import { BottomNav } from "@/components/ui/bottom-nav";
import { Card, CardTitle } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { StatCard } from "@/components/ui/stat-card";
import { ExpenseTile } from "@/components/ui/expense-tile";
import { ProgressRing } from "@/components/ui/progress-ring";
import { Mascot } from "@/components/ui/mascot";
import { Button } from "@/components/ui/button";
import { useUserStore } from "@/store/user-store";
import { useExpenseStore } from "@/store/expense-store";
import { getGreeting, formatCurrency, formatCompactCurrency } from "@/lib/utils";
import {
  Bell,
  Flame,
  Coins,
  TrendingUp,
  Target,
  Sparkles,
  ArrowRight,
  Trophy,
  Zap,
} from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function DashboardPage() {
  const router = useRouter();
  const { user, challenges, goals, notifications } = useUserStore();
  const { getRecentExpenses, getMonthlyTotal } = useExpenseStore();
  
  const recentExpenses = getRecentExpenses(5);
  const monthlyTotal = getMonthlyTotal();
  const budgetPercent = Math.round((monthlyTotal / 55000) * 100);
  const unreadCount = notifications.filter((n) => !n.read).length;
  const activeChallenge = challenges.find((c) => !c.completed);
  const topGoal = goals[0];

  return (
    <PageTransition className="min-h-dvh pb-20 bg-surface dark:bg-navy">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => router.push("/settings")} aria-label="Profile">
              <Avatar src={user.avatar} name={user.name} size="lg" />
            </button>
            <div>
              <p className="text-sm text-on-surface-variant dark:text-gray-400">{getGreeting()}</p>
              <h1 className="text-xl font-bold text-on-surface dark:text-white">{user.name} 👋</h1>
            </div>
          </div>
          <button
            onClick={() => router.push("/notifications")}
            className="relative w-10 h-10 rounded-full flex items-center justify-center bg-surface-container-low dark:bg-navy-300 hover:bg-surface-container transition-colors"
            aria-label="Notifications"
          >
            <Bell size={20} className="text-on-surface dark:text-gray-300" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-error text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="px-5 space-y-5"
      >
        {/* XP & Streak Bar */}
        <motion.div variants={item} className="flex items-center gap-3">
          <Badge variant="default" size="lg">
            <Flame size={14} className="text-orange-500" /> {user.streak} days
          </Badge>
          <Badge variant="tertiary" size="lg">
            <Coins size={14} /> {user.coins.toLocaleString()}
          </Badge>
          <Badge variant="secondary" size="lg">
            <Zap size={14} /> {user.xp.toLocaleString()} XP
          </Badge>
        </motion.div>

        {/* Budget Overview Card */}
        <motion.div variants={item}>
          <Card variant="glass" className="relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-on-surface-variant font-medium">Monthly Spend</p>
                <p className="text-2xl font-extrabold text-on-surface dark:text-white mt-1">
                  {formatCurrency(monthlyTotal)}
                </p>
                <p className="text-xs text-on-surface-variant mt-1">
                  of {formatCurrency(55000)} budget
                </p>
              </div>
              <ProgressRing progress={budgetPercent} size={72} strokeWidth={8}>
                <span className="text-sm font-bold text-primary-container">{budgetPercent}%</span>
              </ProgressRing>
            </div>
            <div className="mt-3 h-2 bg-surface-container rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(budgetPercent, 100)}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-full rounded-full gradient-primary"
              />
            </div>
          </Card>
        </motion.div>

        {/* Quick Stats */}
        <motion.div variants={item} className="grid grid-cols-2 gap-3">
          <StatCard
            icon={TrendingUp}
            label="Savings Rate"
            value="38%"
            subValue="↑ 5% vs last month"
            color="#10b981"
            onClick={() => router.push("/budget")}
          />
          <StatCard
            icon={Target}
            label="Goals Active"
            value={String(goals.length)}
            subValue={`${topGoal?.emoji} ${topGoal?.title}`}
            color="#38bdf8"
            onClick={() => router.push("/goals")}
          />
        </motion.div>

        {/* AI Insight Card */}
        <motion.div variants={item}>
          <Card
            variant="gradient"
            className="cursor-pointer"
            onClick={() => router.push("/chat")}
          >
            <div className="flex items-start gap-3">
              <Mascot mood="happy" size="sm" animate={false} />
              <div className="flex-1">
                <p className="text-sm font-bold text-white">FinBuddy Insight</p>
                <p className="text-xs text-white/80 mt-1 leading-relaxed">
                  You spent 30% less on food this week! Keep up the great habits. 
                  Want to set a new challenge? 🎯
                </p>
              </div>
              <ArrowRight size={18} className="text-white/60 shrink-0 mt-1" />
            </div>
          </Card>
        </motion.div>

        {/* Active Challenge */}
        {activeChallenge && (
          <motion.div variants={item}>
            <Card variant="glass">
              <CardTitle className="flex items-center gap-2 text-base">
                <Trophy size={18} className="text-tertiary-fixed-dim" />
                Active Challenge
              </CardTitle>
              <div className="mt-2 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-sm text-on-surface dark:text-white">
                    {activeChallenge.emoji} {activeChallenge.title}
                  </p>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    {activeChallenge.description}
                  </p>
                </div>
                <ProgressRing
                  progress={(activeChallenge.progress / activeChallenge.target) * 100}
                  size={48}
                  strokeWidth={5}
                  color="#f9bd22"
                >
                  <span className="text-[10px] font-bold">
                    {activeChallenge.progress}/{activeChallenge.target}
                  </span>
                </ProgressRing>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <Badge variant="success" size="sm">+{activeChallenge.xpReward} XP</Badge>
                <Badge variant="tertiary" size="sm">+{activeChallenge.coinReward} coins</Badge>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Recent Transactions */}
        <motion.div variants={item}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-on-surface dark:text-white">Recent Activity</h2>
            <button
              onClick={() => router.push("/budget")}
              className="text-xs font-semibold text-primary-container"
            >
              View All
            </button>
          </div>
          <Card variant="glass" className="p-2">
            <div className="divide-y divide-surface-container-low">
              {recentExpenses.map((expense) => (
                <ExpenseTile key={expense.id} expense={expense} />
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={item} className="pb-4">
          <h2 className="text-base font-bold text-on-surface dark:text-white mb-3">Quick Actions</h2>
          <div className="grid grid-cols-4 gap-3">
            {[
              { emoji: "💬", label: "AI Chat", href: "/chat" },
              { emoji: "➗", label: "Split Bill", href: "/friends/split" },
              { emoji: "🎯", label: "New Goal", href: "/goals/new" },
              { emoji: "📊", label: "Insights", href: "/insights" },
            ].map((action) => (
              <motion.button
                key={action.label}
                whileTap={{ scale: 0.93 }}
                onClick={() => router.push(action.href)}
                className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-surface-container-low dark:bg-navy-300 hover:bg-surface-container transition-colors"
              >
                <span className="text-2xl">{action.emoji}</span>
                <span className="text-[10px] font-semibold text-on-surface-variant">
                  {action.label}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </motion.div>

      <BottomNav />
    </PageTransition>
  );
}
