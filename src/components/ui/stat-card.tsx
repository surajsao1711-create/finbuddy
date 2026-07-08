"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  subValue?: string;
  color?: string;
  className?: string;
  onClick?: () => void;
}

export function StatCard({
  icon: Icon,
  label,
  value,
  subValue,
  color = "#10b981",
  className,
  onClick,
}: StatCardProps) {
  return (
    <motion.div
      whileTap={{ scale: 0.97 }}
      className={cn(
        "glass rounded-2xl p-4 cursor-pointer hover:shadow-glass-lg transition-shadow",
        className
      )}
      onClick={onClick}
    >
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center mb-2"
        style={{ backgroundColor: `${color}20` }}
      >
        <Icon size={18} style={{ color }} />
      </div>
      <p className="text-xs text-on-surface-variant font-medium">{label}</p>
      <p className="text-lg font-bold text-on-surface dark:text-inverse-on-surface mt-0.5">
        {value}
      </p>
      {subValue && (
        <p className="text-xs text-primary-container font-medium mt-0.5">
          {subValue}
        </p>
      )}
    </motion.div>
  );
}
