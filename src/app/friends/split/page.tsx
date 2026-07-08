"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/ui/page-transition";
import { Card } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useUserStore } from "@/store/user-store";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { ArrowLeft, Check, Users, Receipt, Calculator } from "lucide-react";

export default function SplitBillPage() {
  const router = useRouter();
  const { friends } = useUserStore();
  const [amount, setAmount] = useState("");
  const [title, setTitle] = useState("");
  const [selectedFriends, setSelectedFriends] = useState<string[]>([]);
  const [splitType, setSplitType] = useState<"equal" | "custom">("equal");

  const toggleFriend = (id: string) => {
    setSelectedFriends((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const perPerson = selectedFriends.length > 0 && amount
    ? Math.ceil(Number(amount) / (selectedFriends.length + 1))
    : 0;

  const handleSplit = () => {
    if (amount && title && selectedFriends.length > 0) {
      router.push("/friends/settlement");
    }
  };

  return (
    <PageTransition className="min-h-dvh pb-6 bg-surface dark:bg-navy">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="p-1" aria-label="Go back">
            <ArrowLeft size={22} className="text-on-surface dark:text-white" />
          </button>
          <h1 className="text-xl font-extrabold text-on-surface dark:text-white">Split a Bill</h1>
        </div>
      </div>

      <div className="px-5 space-y-5">
        {/* Amount Input */}
        <Card variant="glass" className="text-center">
          <p className="text-sm text-on-surface-variant font-medium mb-2">Total Amount</p>
          <div className="flex items-center justify-center gap-1">
            <span className="text-3xl font-bold text-on-surface-variant">₹</span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              className="text-4xl font-extrabold text-on-surface dark:text-white bg-transparent border-none outline-none text-center w-40 placeholder:text-surface-container-highest"
            />
          </div>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What's this for?"
            className="mt-3 w-full text-center text-sm bg-transparent border-none outline-none text-on-surface-variant placeholder:text-outline-variant"
          />
        </Card>

        {/* Split Type */}
        <div className="flex gap-2">
          <button
            onClick={() => setSplitType("equal")}
            className={cn(
              "flex-1 py-3 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2",
              splitType === "equal"
                ? "bg-primary-container text-white"
                : "bg-surface-container-low dark:bg-navy-300 text-on-surface-variant"
            )}
          >
            <Users size={16} /> Split Equal
          </button>
          <button
            onClick={() => setSplitType("custom")}
            className={cn(
              "flex-1 py-3 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2",
              splitType === "custom"
                ? "bg-primary-container text-white"
                : "bg-surface-container-low dark:bg-navy-300 text-on-surface-variant"
            )}
          >
            <Calculator size={16} /> Custom Split
          </button>
        </div>

        {/* Per Person Preview */}
        {perPerson > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-4 bg-primary-container/10 rounded-xl text-center"
          >
            <p className="text-xs text-on-surface-variant">Per person</p>
            <p className="text-xl font-bold text-primary-container">{formatCurrency(perPerson)}</p>
            <p className="text-xs text-on-surface-variant mt-0.5">
              Split between {selectedFriends.length + 1} people
            </p>
          </motion.div>
        )}

        {/* Select Friends */}
        <div>
          <h2 className="text-base font-bold text-on-surface dark:text-white mb-3">
            Select Friends ({selectedFriends.length})
          </h2>
          <div className="space-y-2 max-h-60 overflow-y-auto scrollbar-hide">
            {friends.slice(0, 10).map((friend) => {
              const isSelected = selectedFriends.includes(friend.id);
              return (
                <motion.button
                  key={friend.id}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleFriend(friend.id)}
                  className={cn(
                    "w-full flex items-center gap-3 p-3 rounded-xl transition-all",
                    isSelected
                      ? "bg-primary-container/10 ring-2 ring-primary-container"
                      : "bg-surface-container-low dark:bg-navy-300"
                  )}
                >
                  <Avatar src={friend.avatar} name={friend.name} size="md" />
                  <span className="flex-1 text-left font-semibold text-sm text-on-surface dark:text-white">
                    {friend.name}
                  </span>
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-6 h-6 rounded-full bg-primary-container flex items-center justify-center"
                    >
                      <Check size={14} className="text-white" />
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Submit */}
        <Button
          size="xl"
          className="w-full"
          onClick={handleSplit}
          disabled={!amount || !title || selectedFriends.length === 0}
        >
          <Receipt size={18} />
          Split {amount ? formatCurrency(Number(amount)) : "Bill"}
        </Button>
      </div>
    </PageTransition>
  );
}
