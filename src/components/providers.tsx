"use client";

import { useEffect } from "react";
import { useThemeStore } from "@/store/theme-store";
import { useAuthStore } from "@/store/auth-store";
import { useUserStore } from "@/store/user-store";
import { useExpenseStore } from "@/store/expense-store";

export function Providers({ children }: { children: React.ReactNode }) {
  const { isDark } = useThemeStore();
  const { isAuthenticated, user, token } = useAuthStore();
  const { setLiveUser, fetchFriends, fetchGroups, fetchNotifications, fetchGoals } = useUserStore();
  const { fetchExpenses } = useExpenseStore();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  // Sync token to localStorage for the API client
  useEffect(() => {
    if (token) {
      localStorage.setItem("finbuddy-token", token);
    }
  }, [token]);

  // When authenticated, fetch real data from API
  useEffect(() => {
    if (isAuthenticated && user) {
      setLiveUser(user);
      // Fetch data from API (will fall back to mock on failure)
      fetchExpenses();
      fetchFriends();
      fetchGroups();
      fetchNotifications();
      fetchGoals();
    }
  }, [isAuthenticated, user]);

  return <>{children}</>;
}
