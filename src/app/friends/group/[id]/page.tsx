"use client";

import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/ui/page-transition";
import { Card, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarGroup } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProgressRing } from "@/components/ui/progress-ring";
import { useUserStore } from "@/store/user-store";
import { formatCurrency } from "@/lib/utils";
import { ArrowLeft, Plus, Receipt, Trophy, Camera, Settings } from "lucide-react";

export default function GroupPage() {
  const { id } = useParams();
  const router = useRouter();
  const { groups } = useUserStore();
  const group = groups.find((g) => g.id === id);

  if (!group) {
    return (
      <div className="min-h-dvh flex items-center justify-center">
        <p>Group not found</p>
      </div>
    );
  }

  const settledPercent = Math.round(
    ((group.totalExpenses - group.pendingSettlements) / group.totalExpenses) * 100
  );

  return (
    <PageTransition className="min-h-dvh pb-6 bg-surface dark:bg-navy">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="p-1" aria-label="Go back">
            <ArrowLeft size={22} className="text-on-surface dark:text-white" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-extrabold text-on-surface dark:text-white">
              {group.emoji} {group.name}
            </h1>
            <p className="text-xs text-on-surface-variant">{group.members.length + 1} members</p>
          </div>
          <button className="p-2 rounded-full hover:bg-surface-container-low" aria-label="Settings">
            <Settings size={20} className="text-on-surface-variant" />
          </button>
        </div>
      </div>

      <div className="px-5 space-y-5">
        {/* Group Stats */}
        <Card variant="glass">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-on-surface-variant">Total Expenses</p>
              <p className="text-2xl font-extrabold text-on-surface dark:text-white mt-1">
                {formatCurrency(group.totalExpenses)}
              </p>
            </div>
            <ProgressRing progress={settledPercent} size={64} strokeWidth={6}>
              <span className="text-xs font-bold text-primary-container">{settledPercent}%</span>
            </ProgressRing>
          </div>
          {group.pendingSettlements > 0 && (
            <div className="mt-3 p-3 bg-tertiary-fixed/20 rounded-xl flex items-center justify-between">
              <span className="text-sm font-medium text-on-surface dark:text-white">Pending Settlements</span>
              <span className="font-bold text-tertiary">{formatCurrency(group.pendingSettlements)}</span>
            </div>
          )}
        </Card>

        {/* Members */}
        <div>
          <h2 className="text-base font-bold text-on-surface dark:text-white mb-3">Members</h2>
          <div className="space-y-2">
            {group.members.map((member) => (
              <div key={member.id} className="flex items-center gap-3 p-3 glass rounded-xl">
                <Avatar src={member.avatar} name={member.name} size="md" />
                <div className="flex-1">
                  <p className="font-semibold text-sm text-on-surface dark:text-white">{member.name}</p>
                  <p className="text-xs text-on-surface-variant">{member.relationship}</p>
                </div>
                {member.pendingAmount > 0 && (
                  <Badge
                    variant={member.settlementStatus === "owes_you" ? "success" : "error"}
                    size="sm"
                  >
                    {member.settlementStatus === "owes_you" ? "+" : "-"}
                    {formatCurrency(member.pendingAmount)}
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3">
          <Button variant="glass" className="flex-col h-auto py-4 gap-2" onClick={() => router.push("/friends/split")}>
            <Receipt size={20} className="text-primary-container" />
            <span className="text-xs">Add Expense</span>
          </Button>
          <Button variant="glass" className="flex-col h-auto py-4 gap-2">
            <Trophy size={20} className="text-tertiary-fixed-dim" />
            <span className="text-xs">Leaderboard</span>
          </Button>
          <Button variant="glass" className="flex-col h-auto py-4 gap-2">
            <Camera size={20} className="text-secondary" />
            <span className="text-xs">Memories</span>
          </Button>
        </div>

        {/* Settle Up Button */}
        {group.pendingSettlements > 0 && (
          <Button
            size="xl"
            className="w-full"
            onClick={() => router.push("/friends/settlement")}
          >
            Settle Up • {formatCurrency(group.pendingSettlements)}
          </Button>
        )}
      </div>
    </PageTransition>
  );
}
