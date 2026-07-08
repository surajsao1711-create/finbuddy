"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mascot } from "@/components/ui/mascot";
import { ChevronRight, Sparkles, PiggyBank, Users, Brain } from "lucide-react";

const slides = [
  {
    icon: Brain,
    mascotMood: "happy" as const,
    title: "Meet Your AI\nFinance Buddy",
    description: "FinBuddy uses behavioral science to help you build lasting money habits — no boring spreadsheets!",
    color: "#10b981",
  },
  {
    icon: PiggyBank,
    mascotMood: "excited" as const,
    title: "Grow Your\nSavings Islands",
    description: "Watch your goals come to life as interactive islands. Save more, unlock more paradise!",
    color: "#38bdf8",
  },
  {
    icon: Users,
    mascotMood: "happy" as const,
    title: "Split & Settle\nWith Friends",
    description: "Split bills, track who owes what, and settle up — all with zero awkwardness.",
    color: "#f9bd22",
  },
  {
    icon: Sparkles,
    mascotMood: "celebrating" as const,
    title: "Earn XP &\nLevel Up",
    description: "Complete daily missions, build streaks, and climb the ranks. Finance just got fun!",
    color: "#a78bfa",
  },
];

export default function WelcomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const router = useRouter();

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      router.push("/dashboard");
    }
  };

  const handleSkip = () => {
    router.push("/dashboard");
  };

  const slide = slides[currentSlide];

  return (
    <div className="min-h-dvh flex flex-col bg-surface px-6 py-8 relative overflow-hidden">
      {/* Skip button */}
      <div className="flex justify-end">
        <button
          onClick={handleSkip}
          className="text-sm font-semibold text-on-surface-variant hover:text-on-surface transition-colors"
        >
          Skip
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center text-center"
          >
            {/* Illustration area */}
            <div className="relative mb-10">
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="w-40 h-40 rounded-full flex items-center justify-center"
                style={{ backgroundColor: `${slide.color}15` }}
              >
                <Mascot mood={slide.mascotMood} size="lg" />
              </motion.div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
                className="absolute -top-2 -right-2 w-12 h-12 rounded-full flex items-center justify-center"
                style={{ backgroundColor: `${slide.color}20` }}
              >
                <slide.icon size={24} style={{ color: slide.color }} />
              </motion.div>
            </div>

            {/* Text */}
            <h2 className="text-3xl font-extrabold text-on-surface leading-tight whitespace-pre-line">
              {slide.title}
            </h2>
            <p className="text-on-surface-variant text-base mt-4 max-w-xs leading-relaxed">
              {slide.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom section */}
      <div className="space-y-6">
        {/* Dots */}
        <div className="flex justify-center gap-2">
          {slides.map((_, i) => (
            <motion.div
              key={i}
              className="h-2 rounded-full"
              animate={{
                width: i === currentSlide ? 24 : 8,
                backgroundColor: i === currentSlide ? "#10b981" : "#bbcabf",
              }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>

        {/* Button */}
        <Button onClick={handleNext} size="xl" className="w-full">
          {currentSlide < slides.length - 1 ? (
            <>
              Next <ChevronRight size={18} />
            </>
          ) : (
            <>
              Get Started <Sparkles size={18} />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
