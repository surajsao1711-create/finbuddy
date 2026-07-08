"use client";

import { motion } from "framer-motion";
import { cn, formatCurrency, timeAgo } from "@/lib/utils";
import { Expense, ExpenseCategory } from "@/types";
import {
  Utensils,
  Fuel,
  Home,
  ShoppingBag,
  Plane,
  Film,
  CreditCard,
  Coffee,
  Banknote,
  FileText,
  Heart,
  Gamepad2,
  ShoppingCart,
  Dumbbell,
  GraduationCap,
} from "lucide-react";

const categoryConfig: Record<ExpenseCategory, { icon: React.ElementType; color: string; bg: string }> = {
  food: { icon: Utensils, color: "#10b981", bg: "#10b98115" },
  fuel: { icon: Fuel, color: "#f97316", bg: "#f9731615" },
  rent: { icon: Home, color: "#8b5cf6", bg: "#8b5cf615" },
  shopping: { icon: ShoppingBag, color: "#ec4899", bg: "#ec489915" },
  travel: { icon: Plane, color: "#38bdf8", bg: "#38bdf815" },
  movies: { icon: Film, color: "#a78bfa", bg: "#a78bfa15" },
  subscriptions: { icon: CreditCard, color: "#06b6d4", bg: "#06b6d415" },
  coffee: { icon: Coffee, color: "#92400e", bg: "#92400e15" },
  salary: { icon: Banknote, color: "#10b981", bg: "#10b98115" },
  bills: { icon: FileText, color: "#ef4444", bg: "#ef444415" },
  medical: { icon: Heart, color: "#f43f5e", bg: "#f43f5e15" },
  entertainment: { icon: Gamepad2, color: "#8b5cf6", bg: "#8b5cf615" },
  groceries: { icon: ShoppingCart, color: "#22c55e", bg: "#22c55e15" },
  fitness: { icon: Dumbbell, color: "#ef4444", bg: "#ef444415" },
  education: { icon: GraduationCap, color: "#3b82f6", bg: "#3b82f615" },
};

interface ExpenseTileProps {
  expense: Expense;
  className?: string;
  onClick?: () => void;
}

export function ExpenseTile({ expense, className, onClick }: ExpenseTileProps) {
  const config = categoryConfig[expense.category];
  const Icon = config.icon;

  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      className={cn(
        "flex items-center gap-3 p-3 rounded-xl hover:bg-surface-container-low transition-colors cursor-pointer",
        className
      )}
      onClick={onClick}
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
        style={{ backgroundColor: config.bg }}
      >
        <Icon size={20} style={{ color: config.color }} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm text-on-surface dark:text-inverse-on-surface truncate">
          {expense.merchant}
        </p>
        <p className="text-xs text-on-surface-variant mt-0.5">
          {expense.category.charAt(0).toUpperCase() + expense.category.slice(1)} • {timeAgo(expense.date)}
        </p>
      </div>
      <div className="text-right shrink-0">
        <p
          className={cn(
            "font-bold text-sm",
            expense.isIncome ? "text-primary-container" : "text-on-surface dark:text-inverse-on-surface"
          )}
        >
          {expense.isIncome ? "+" : "-"}{formatCurrency(expense.amount)}
        </p>
        <p className="text-xs text-on-surface-variant">{expense.paymentMethod}</p>
      </div>
    </motion.div>
  );
}
