import { create } from "zustand";
import { User, Friend, Group, Notification, Goal, Challenge } from "@/types";
import { currentUser } from "@/mock/user";
import { friends } from "@/mock/friends";
import { groups } from "@/mock/groups";
import { notifications } from "@/mock/notifications";
import { goals, challenges } from "@/mock/goals";

interface UserState {
  user: User;
  friends: Friend[];
  groups: Group[];
  notifications: Notification[];
  goals: Goal[];
  challenges: Challenge[];
  addXp: (amount: number) => void;
  addCoins: (amount: number) => void;
  incrementStreak: () => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  unreadCount: () => number;
  completeChallenge: (id: string) => void;
  updateGoalProgress: (goalId: string, amount: number) => void;
}

export const useUserStore = create<UserState>((set, get) => ({
  user: currentUser,
  friends,
  groups,
  notifications,
  goals,
  challenges,
  
  addXp: (amount) =>
    set((state) => ({
      user: { ...state.user, xp: state.user.xp + amount },
    })),
  
  addCoins: (amount) =>
    set((state) => ({
      user: { ...state.user, coins: state.user.coins + amount },
    })),
  
  incrementStreak: () =>
    set((state) => ({
      user: { ...state.user, streak: state.user.streak + 1 },
    })),
  
  markNotificationRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    })),
  
  markAllNotificationsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
    })),
  
  unreadCount: () => get().notifications.filter((n) => !n.read).length,
  
  completeChallenge: (id) =>
    set((state) => ({
      challenges: state.challenges.map((c) =>
        c.id === id ? { ...c, completed: true, progress: c.target } : c
      ),
    })),
  
  updateGoalProgress: (goalId, amount) =>
    set((state) => ({
      goals: state.goals.map((g) =>
        g.id === goalId
          ? { ...g, currentAmount: Math.min(g.currentAmount + amount, g.targetAmount) }
          : g
      ),
    })),
}));
