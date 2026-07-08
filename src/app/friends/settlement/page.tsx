"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { PageTransition } from "@/components/ui/page-transition";
import { Mascot } from "@/components/ui/mascot";
import { Button } from "@/components/ui/button";
import { CheckCircle2, PartyPopper, ArrowLeft } from "lucide-react";

export default function SettlementPage() {
  const router = useRouter();
  const [settled, setSettled] = useState(false);

  const handleSettle = () => {
    setSettled(true);
  };

  if (settled) {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center bg-surface dark:bg-navy px-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.5, duration: 0.8 }}
          className="flex flex-col items-center text-center"
        >
          {/* Confetti effect */}
          <div className="relative">
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-3 h-3 rounded-full"
                style={{
                  background: ["#10b981", "#38bdf8", "#f9bd22", "#a78bfa", "#f472b6"][i % 5],
                }}
                initial={{ x: 0, y: 0, opacity: 1 }}
                animate={{
                  x: Math.cos((i * 30 * Math.PI) / 180) * 100,
                  y: Math.sin((i * 30 * Math.PI) / 180) * 100,
                  opacity: 0,
                  scale: 0,
                }}
                transition={{ duration: 1, delay: 0.2 }}
              />
            ))}
            <Mascot mood="celebrating" size="lg" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center justify-center gap-2 mt-6">
              <CheckCircle2 size={28} className="text-primary-container" />
              <h1 className="text-2xl font-extrabold text-on-surface dark:text-white">
                Settlement Success!
              </h1>
            </div>
            <p className="text-on-surface-variant mt-3 max-w-xs">
              All pending amounts have been settled. Your friends have been notified!
            </p>

            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-tertiary-fixed-dim font-semibold">
              <PartyPopper size={16} />
              +250 XP earned
            </div>
          </motion.div>

          <Button
            size="xl"
            className="w-full mt-8"
            onClick={() => router.push("/friends")}
          >
            Back to Friends
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <PageTransition className="min-h-dvh flex flex-col items-center justify-center bg-surface dark:bg-navy px-6">
      <div className="flex items-center gap-3 absolute top-6 left-5">
        <button onClick={() => router.back()} className="p-1" aria-label="Go back">
          <ArrowLeft size={22} className="text-on-surface dark:text-white" />
        </button>
        <h1 className="text-xl font-extrabold text-on-surface dark:text-white">Settle Up</h1>
      </div>

      <div className="text-center">
        <Mascot mood="excited" size="lg" />
        <h2 className="text-xl font-bold text-on-surface dark:text-white mt-6">
          Ready to settle?
        </h2>
        <p className="text-on-surface-variant mt-2 max-w-xs">
          Tap below to mark all pending splits as settled. Your friends will be notified instantly.
        </p>
        <Button size="xl" className="w-full mt-8" onClick={handleSettle}>
          Confirm Settlement
        </Button>
      </div>
    </PageTransition>
  );
}
