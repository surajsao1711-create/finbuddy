"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/ui/page-transition";
import { Card, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mascot } from "@/components/ui/mascot";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { ArrowLeft, TrendingDown, TrendingUp, Lightbulb, Award, ArrowRight } from "lucide-react";

const insights = [
  {
    type: "positive" as const,
    title: "Food spending down 25%",
    description: "You spent ₹2,800 less on food this month compared to June. The \"Cook at Home\" challenge is working!",
    icon: TrendingDown,
    color: "#10b981",
    badge: "Great job!",
  },
  {
    type: "tip" as const,
    title: "Subscription Optimization",
    description: "You haven't used Hotstar in 45 days. Cancelling could save ₹299/month (₹3,588/year).",
    icon: Lightbulb,
    color: "#f9bd22",
    badge: "Save ₹3.5K/yr",
  },
  {
    type: "positive" as const,
    title: "Transport costs optimized",
    description: "Using metro twice a week saved you ₹2,400 this month vs Uber rides.",
    icon: TrendingDown,
    color: "#38bdf8",
    badge: "Optimized",
  },
  {
    type: "alert" as const,
    title: "Coffee budget at 84%",
    description: "At current pace, you'll exceed your ₹2,500 coffee budget by ₹400. Consider brewing at home 2 more days.",
    icon: TrendingUp,
    color: "#ba1a1a",
    badge: "Watch out",
  },
  {
    type: "achievement" as const,
    title: "Savings rate: 38%",
    description: "You're saving 38% of your income — that's in the top 10% of FinBuddy users your age!",
    icon: Award,
    color: "#a78bfa",
    badge: "Top 10%",
  },
];

export default function InsightsPage() {
  const router = useRouter();

  return (
    <PageTransition className="min-h-dvh pb-6 bg-surface dark:bg-navy">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="p-1" aria-label="Go back">
            <ArrowLeft size={22} className="text-on-surface dark:text-white" />
          </button>
          <h1 className="text-xl font-extrabold text-on-surface dark:text-white">Financial Insights</h1>
        </div>
      </div>

      <div className="px-5 space-y-5">
        {/* AI Summary */}
        <Card variant="gradient">
          <div className="flex items-start gap-3">
            <Mascot mood="happy" size="sm" animate={false} />
            <div>
              <p className="font-bold text-white text-sm">Your July Summary</p>
              <p className="text-white/80 text-xs mt-1 leading-relaxed">
                You're doing amazing! Spending is down 18% overall, savings rate is up, 
                and you're on track for your Bali trip. Keep the momentum going! 🚀
              </p>
            </div>
          </div>
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-3 gap-3">
          <div className="glass rounded-xl p-3 text-center">
            <p className="text-lg font-extrabold text-primary-container">-18%</p>
            <p className="text-[10px] text-on-surface-variant">Spend Change</p>
          </div>
          <div className="glass rounded-xl p-3 text-center">
            <p className="text-lg font-extrabold text-tertiary-fixed-dim">38%</p>
            <p className="text-[10px] text-on-surface-variant">Savings Rate</p>
          </div>
          <div className="glass rounded-xl p-3 text-center">
            <p className="text-lg font-extrabold text-secondary">27</p>
            <p className="text-[10px] text-on-surface-variant">Day Streak</p>
          </div>
        </div>

        {/* Insight Cards */}
        <h2 className="text-base font-bold text-on-surface dark:text-white">Personalized Insights</h2>
        {insights.map((insight, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card variant="glass" className="p-4">
              <div className="flex items-start gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${insight.color}15` }}
                >
                  <insight.icon size={20} style={{ color: insight.color }} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-bold text-sm text-on-surface dark:text-white">{insight.title}</p>
                    <Badge
                      variant={insight.type === "alert" ? "error" : insight.type === "achievement" ? "secondary" : "success"}
                      size="sm"
                    >
                      {insight.badge}
                    </Badge>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {insight.description}
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}

        {/* CTA */}
        <Button
          variant="outline"
          size="lg"
          className="w-full"
          onClick={() => router.push("/chat")}
        >
          Ask FinBuddy for more insights <ArrowRight size={16} />
        </Button>
      </div>
    </PageTransition>
  );
}
