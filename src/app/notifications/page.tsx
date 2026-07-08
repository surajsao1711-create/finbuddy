"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/ui/page-transition";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useUserStore } from "@/store/user-store";
import { timeAgo, cn } from "@/lib/utils";
import { ArrowLeft, CheckCheck, Bell, Coins, Flame, Target, Users, Brain, CreditCard, Trophy } from "lucide-react";
import { Notification } from "@/types";

const typeConfig: Record<Notification["type"], { icon: React.ElementType; color: string }> = {
  settlement: { icon: Coins, color: "#10b981" },
  streak: { icon: Flame, color: "#f97316" },
  budget: { icon: Target, color: "#38bdf8" },
  challenge: { icon: Trophy, color: "#a78bfa" },
  salary: { icon: Coins, color: "#10b981" },
  goal: { icon: Target, color: "#f9bd22" },
  friend: { icon: Users, color: "#ec4899" },
  ai: { icon: Brain, color: "#06b6d4" },
  subscription: { icon: CreditCard, color: "#8b5cf6" },
  achievement: { icon: Trophy, color: "#f9bd22" },
};

export default function NotificationsPage() {
  const router = useRouter();
  const { notifications, markAllNotificationsRead, markNotificationRead } = useUserStore();
  const unread = notifications.filter((n) => !n.read);

  return (
    <PageTransition className="min-h-dvh pb-6 bg-surface dark:bg-navy">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => router.back()} className="p-1" aria-label="Go back">
              <ArrowLeft size={22} className="text-on-surface dark:text-white" />
            </button>
            <h1 className="text-xl font-extrabold text-on-surface dark:text-white">Notifications</h1>
            {unread.length > 0 && (
              <Badge variant="error" size="sm">{unread.length}</Badge>
            )}
          </div>
          {unread.length > 0 && (
            <button
              onClick={markAllNotificationsRead}
              className="text-xs font-semibold text-primary-container flex items-center gap-1"
            >
              <CheckCheck size={14} /> Mark all read
            </button>
          )}
        </div>
      </div>

      <div className="px-5 space-y-2">
        {notifications.slice(0, 30).map((notif, i) => {
          const config = typeConfig[notif.type];
          const Icon = config.icon;
          return (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => markNotificationRead(notif.id)}
              className={cn(
                "flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-colors",
                !notif.read ? "bg-primary-container/5" : "hover:bg-surface-container-low"
              )}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${config.color}15` }}
              >
                <Icon size={16} style={{ color: config.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className={cn(
                  "text-sm truncate",
                  !notif.read ? "font-bold text-on-surface dark:text-white" : "font-medium text-on-surface dark:text-gray-300"
                )}>
                  {notif.title}
                </p>
                <p className="text-xs text-on-surface-variant mt-0.5 line-clamp-2">{notif.message}</p>
                <p className="text-[10px] text-on-surface-variant/60 mt-1">{timeAgo(notif.timestamp)}</p>
              </div>
              {!notif.read && (
                <div className="w-2 h-2 rounded-full bg-primary-container shrink-0 mt-2" />
              )}
            </motion.div>
          );
        })}
      </div>
    </PageTransition>
  );
}
