"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/ui/page-transition";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mascot } from "@/components/ui/mascot";
import { cn } from "@/lib/utils";
import { ArrowLeft, Sparkles } from "lucide-react";

const goalTemplates = [
  { emoji: "✈️", title: "Travel Fund", category: "travel" },
  { emoji: "🛡️", title: "Emergency Fund", category: "emergency" },
  { emoji: "💻", title: "New Gadget", category: "purchase" },
  { emoji: "📈", title: "Investment", category: "investment" },
  { emoji: "🏠", title: "Home Down Payment", category: "purchase" },
  { emoji: "🎓", title: "Education", category: "experience" },
  { emoji: "🚗", title: "New Car", category: "purchase" },
  { emoji: "💍", title: "Wedding Fund", category: "experience" },
];

export default function NewGoalPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const handleCreate = () => {
    // In real app this would create the goal
    router.push("/goals");
  };

  return (
    <PageTransition className="min-h-dvh pb-6 bg-surface dark:bg-navy">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="p-1" aria-label="Go back">
            <ArrowLeft size={22} className="text-on-surface dark:text-white" />
          </button>
          <h1 className="text-xl font-extrabold text-on-surface dark:text-white">Start a New Build</h1>
        </div>
      </div>

      <div className="px-5 space-y-6">
        <div className="flex justify-center">
          <Mascot mood="excited" size="md" />
        </div>

        <p className="text-center text-on-surface-variant text-sm">
          Pick a goal type or create your own. Every journey starts with a single step!
        </p>

        {/* Templates */}
        <div className="grid grid-cols-4 gap-3">
          {goalTemplates.map((template, i) => (
            <motion.button
              key={i}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                setSelected(i);
                setTitle(template.title);
              }}
              className={cn(
                "flex flex-col items-center gap-1.5 p-3 rounded-2xl transition-all",
                selected === i
                  ? "bg-primary-container/10 ring-2 ring-primary-container"
                  : "bg-surface-container-low dark:bg-navy-300"
              )}
            >
              <span className="text-2xl">{template.emoji}</span>
              <span className="text-[10px] font-semibold text-on-surface-variant text-center leading-tight">
                {template.title}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Custom Fields */}
        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-on-surface dark:text-white block mb-2">
              Goal Name
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Bali Vacation"
              className="w-full h-12 px-4 rounded-xl bg-surface-container-low dark:bg-navy-300 text-sm text-on-surface dark:text-white placeholder:text-on-surface-variant border-2 border-transparent focus:border-primary-container focus:outline-none"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-on-surface dark:text-white block mb-2">
              Target Amount
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant font-bold">₹</span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="150000"
                className="w-full h-12 pl-8 pr-4 rounded-xl bg-surface-container-low dark:bg-navy-300 text-sm text-on-surface dark:text-white placeholder:text-on-surface-variant border-2 border-transparent focus:border-primary-container focus:outline-none"
              />
            </div>
          </div>
        </div>

        <Button
          size="xl"
          className="w-full"
          onClick={handleCreate}
          disabled={!title || !amount}
        >
          <Sparkles size={18} /> Create Goal
        </Button>
      </div>
    </PageTransition>
  );
}
