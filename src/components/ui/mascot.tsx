"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MascotProps {
  mood?: "happy" | "excited" | "thinking" | "celebrating";
  size?: "sm" | "md" | "lg";
  className?: string;
  animate?: boolean;
}

export function Mascot({ mood = "happy", size = "md", className, animate = true }: MascotProps) {
  const sizeClasses = {
    sm: "w-12 h-12",
    md: "w-20 h-20",
    lg: "w-32 h-32",
  };

  const moodEmojis = {
    happy: "😊",
    excited: "🤩",
    thinking: "🤔",
    celebrating: "🎉",
  };

  const moodColors = {
    happy: "from-primary-container to-emerald-600",
    excited: "from-tertiary-fixed-dim to-tertiary-container",
    thinking: "from-secondary-container to-secondary",
    celebrating: "from-primary-fixed to-primary-container",
  };

  return (
    <motion.div
      animate={animate ? { y: [0, -8, 0] } : undefined}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      className={cn(
        "relative rounded-full flex items-center justify-center bg-gradient-to-br shadow-lg",
        sizeClasses[size],
        moodColors[mood],
        className
      )}
    >
      <span className={cn("select-none", size === "lg" ? "text-5xl" : size === "md" ? "text-3xl" : "text-xl")}>
        {moodEmojis[mood]}
      </span>
      {mood === "celebrating" && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.2, 1] }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="absolute -top-1 -right-1 text-lg"
        >
          ✨
        </motion.div>
      )}
    </motion.div>
  );
}
