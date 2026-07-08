"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { PageTransition } from "@/components/ui/page-transition";
import { BottomNav } from "@/components/ui/bottom-nav";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarGroup } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useUserStore } from "@/store/user-store";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { Users, ArrowRight, Plus, Search, TrendingUp, TrendingDown } from "lucide-react";

export default function FriendsPage() {
  const router = useRouter();
  const { friends, groups } = useUserStore();
  const [tab, setTab] = useState<"friends" | "groups">("friends");
  const [search, setSearch] = useState("");

  const filteredFriends = friends.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalOwed = friends
    .filter((f) => f.settlementStatus === "owes_you")
    .reduce((sum, f) => sum + f.pendingAmount, 0);
  const totalOwe = friends
    .filter((f) => f.settlementStatus === "you_owe")
    .reduce((sum, f) => sum + f.pendingAmount, 0);

  return (
    <PageTransition className="min-h-dvh pb-20 bg-surface dark:bg-navy">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-extrabold text-on-surface dark:text-white">Friends & Groups</h1>
          <Button size="icon-sm" variant="outline">
            <Plus size={18} />
          </Button>
        </div>

        {/* Settlement Summary */}
        <div className="flex gap-3 mt-4">
          <div className="flex-1 glass rounded-xl p-3">
            <div className="flex items-center gap-1 text-xs text-on-surface-variant">
              <TrendingUp size={12} className="text-primary-container" />
              You're owed
            </div>
            <p className="text-lg font-bold text-primary-container mt-0.5">
              {formatCurrency(totalOwed)}
            </p>
          </div>
          <div className="flex-1 glass rounded-xl p-3">
            <div className="flex items-center gap-1 text-xs text-on-surface-variant">
              <TrendingDown size={12} className="text-error" />
              You owe
            </div>
            <p className="text-lg font-bold text-error mt-0.5">
              {formatCurrency(totalOwe)}
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-5 mb-4">
        <div className="flex gap-1 bg-surface-container-low dark:bg-navy-300 rounded-full p-1">
          {(["friends", "groups"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "flex-1 py-2 rounded-full text-sm font-semibold transition-all",
                tab === t
                  ? "bg-white dark:bg-navy shadow-sm text-on-surface dark:text-white"
                  : "text-on-surface-variant"
              )}
            >
              {t === "friends" ? "Friends" : "Groups"}
            </button>
          ))}
        </div>
      </div>

      {/* Search */}
      <div className="px-5 mb-4">
        <div className="relative">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search ${tab}...`}
            className="w-full h-10 pl-10 pr-4 rounded-full bg-surface-container-low dark:bg-navy-300 text-sm text-on-surface dark:text-white placeholder:text-on-surface-variant border-0 focus:outline-none focus:ring-2 focus:ring-primary-container"
          />
        </div>
      </div>

      <div className="px-5 space-y-3">
        {tab === "friends" ? (
          filteredFriends.map((friend, i) => (
            <motion.div
              key={friend.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card variant="glass" className="p-4 cursor-pointer" onClick={() => {}}>
                <div className="flex items-center gap-3">
                  <Avatar src={friend.avatar} name={friend.name} size="lg" />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm text-on-surface dark:text-white truncate">
                      {friend.name}
                    </p>
                    <p className="text-xs text-on-surface-variant">{friend.relationship}</p>
                  </div>
                  <div className="text-right">
                    {friend.settlementStatus === "settled" ? (
                      <Badge variant="success" size="sm">Settled ✓</Badge>
                    ) : friend.settlementStatus === "owes_you" ? (
                      <p className="text-sm font-bold text-primary-container">
                        +{formatCurrency(friend.pendingAmount)}
                      </p>
                    ) : (
                      <p className="text-sm font-bold text-error">
                        -{formatCurrency(friend.pendingAmount)}
                      </p>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))
        ) : (
          groups.map((group, i) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card
                variant="glass"
                className="p-4 cursor-pointer"
                onClick={() => router.push(`/friends/group/${group.id}`)}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-2xl">
                    {group.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm text-on-surface dark:text-white truncate">
                      {group.name}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <AvatarGroup
                        avatars={group.members.map((m) => ({ src: m.avatar, name: m.name }))}
                        max={3}
                        size="sm"
                      />
                      <span className="text-xs text-on-surface-variant">
                        {group.members.length + 1} members
                      </span>
                    </div>
                  </div>
                  <ArrowRight size={16} className="text-on-surface-variant" />
                </div>
                {group.pendingSettlements > 0 && (
                  <div className="mt-3 pt-3 border-t border-surface-container-low flex items-center justify-between">
                    <span className="text-xs text-on-surface-variant">Pending</span>
                    <Badge variant="warning" size="sm">{formatCurrency(group.pendingSettlements)}</Badge>
                  </div>
                )}
              </Card>
            </motion.div>
          ))
        )}
      </div>

      {/* FAB */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => router.push("/friends/split")}
        className="fixed bottom-20 right-5 w-14 h-14 rounded-full gradient-primary shadow-emerald flex items-center justify-center text-white z-40"
        aria-label="Split a bill"
      >
        <Plus size={24} />
      </motion.button>

      <BottomNav />
    </PageTransition>
  );
}
