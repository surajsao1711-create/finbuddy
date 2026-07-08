"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/ui/page-transition";
import { Card } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useUserStore } from "@/store/user-store";
import { useThemeStore } from "@/store/theme-store";
import { formatCurrency } from "@/lib/utils";
import {
  ArrowLeft,
  Moon,
  Sun,
  Bell,
  Shield,
  HelpCircle,
  LogOut,
  ChevronRight,
  Flame,
  Coins,
  Zap,
  Star,
} from "lucide-react";

export default function SettingsPage() {
  const router = useRouter();
  const { user } = useUserStore();
  const { isDark, toggleTheme } = useThemeStore();

  const menuItems = [
    { icon: Bell, label: "Notifications", subtitle: "Push, email & in-app", href: "/notifications" },
    { icon: Shield, label: "Privacy & Security", subtitle: "Biometrics, data", href: "#" },
    { icon: HelpCircle, label: "Help & Support", subtitle: "FAQ, contact us", href: "#" },
  ];

  return (
    <PageTransition className="min-h-dvh pb-6 bg-surface dark:bg-navy">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="p-1" aria-label="Go back">
            <ArrowLeft size={22} className="text-on-surface dark:text-white" />
          </button>
          <h1 className="text-xl font-extrabold text-on-surface dark:text-white">Profile</h1>
        </div>
      </div>

      <div className="px-5 space-y-5">
        {/* Profile Card */}
        <Card variant="glass" className="flex flex-col items-center py-6">
          <Avatar src={user.avatar} name={user.name} size="xl" />
          <h2 className="text-xl font-extrabold text-on-surface dark:text-white mt-3">{user.name}</h2>
          <p className="text-sm text-on-surface-variant">{user.role}</p>
          <div className="flex items-center gap-2 mt-2">
            <Badge variant="default" size="lg">
              <Star size={12} /> {user.level}
            </Badge>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-4 gap-4 mt-5 w-full">
            <div className="text-center">
              <p className="text-lg font-extrabold text-primary-container">{user.streak}</p>
              <p className="text-[10px] text-on-surface-variant flex items-center justify-center gap-0.5">
                <Flame size={10} /> Streak
              </p>
            </div>
            <div className="text-center">
              <p className="text-lg font-extrabold text-tertiary-fixed-dim">{user.coins.toLocaleString()}</p>
              <p className="text-[10px] text-on-surface-variant flex items-center justify-center gap-0.5">
                <Coins size={10} /> Coins
              </p>
            </div>
            <div className="text-center">
              <p className="text-lg font-extrabold text-secondary">{user.xp.toLocaleString()}</p>
              <p className="text-[10px] text-on-surface-variant flex items-center justify-center gap-0.5">
                <Zap size={10} /> XP
              </p>
            </div>
            <div className="text-center">
              <p className="text-lg font-extrabold text-on-surface dark:text-white">
                {formatCurrency(user.monthlyIncome).replace("₹", "₹")}
              </p>
              <p className="text-[10px] text-on-surface-variant">Income</p>
            </div>
          </div>
        </Card>

        {/* Dark Mode Toggle */}
        <Card variant="glass" className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isDark ? (
                <Moon size={20} className="text-secondary" />
              ) : (
                <Sun size={20} className="text-tertiary-fixed-dim" />
              )}
              <div>
                <p className="font-semibold text-sm text-on-surface dark:text-white">
                  {isDark ? "Dark Mode" : "Light Mode"}
                </p>
                <p className="text-xs text-on-surface-variant">
                  {isDark ? "Easy on the eyes" : "Bright and clean"}
                </p>
              </div>
            </div>
            <button
              onClick={toggleTheme}
              className={`relative w-12 h-7 rounded-full transition-colors duration-300 ${
                isDark ? "bg-primary-container" : "bg-surface-container-highest"
              }`}
              role="switch"
              aria-checked={isDark}
              aria-label="Toggle dark mode"
            >
              <motion.div
                className="absolute top-0.5 w-6 h-6 rounded-full bg-white shadow-md"
                animate={{ left: isDark ? "calc(100% - 26px)" : "2px" }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
          </div>
        </Card>

        {/* Menu Items */}
        <div className="space-y-2">
          {menuItems.map((item) => (
            <Card
              key={item.label}
              variant="glass"
              className="p-4 cursor-pointer"
              onClick={() => item.href !== "#" && router.push(item.href)}
            >
              <div className="flex items-center gap-3">
                <item.icon size={20} className="text-on-surface-variant" />
                <div className="flex-1">
                  <p className="font-semibold text-sm text-on-surface dark:text-white">{item.label}</p>
                  <p className="text-xs text-on-surface-variant">{item.subtitle}</p>
                </div>
                <ChevronRight size={16} className="text-on-surface-variant" />
              </div>
            </Card>
          ))}
        </div>

        {/* Logout */}
        <button className="w-full flex items-center justify-center gap-2 py-3 text-error font-semibold text-sm">
          <LogOut size={16} /> Log Out
        </button>
      </div>
    </PageTransition>
  );
}
