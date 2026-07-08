import { create } from "zustand";
import { User, Friend, Group, Notification, Goal, Challenge } from "@/types";
import { currentUser } from "@/mock/user";
import { friends as mockFriends } from "@/mock/friends";
import { groups as mockGroups } from "@/mock/groups";
import { notifications as mockNotifications } from "@/mock/notifications";
import { goals as mockGoals, challenges as mockChallenges } from "@/mock/goals";
import { friendService } from "@/services/friend.service";
import { groupService } from "@/services/group.service";
import { notificationService } from "@/services/notification.service";
import { goalService } from "@/services/goal.service";

interface UserState {
  user: User;
  friends: Friend[];
  groups: Group[];
  notifications: Notification[];
  goals: Goal[];
  challenges: Challenge[];
  isLive: boolean;
  setLiveUser: (user: any) => void;
  fetchFriends: () => Promise<void>;
  fetchGroups: () => Promise<void>;
  fetchNotifications: () => Promise<void>;
  fetchGoals: () => Promise<void>;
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
  friends: mockFriends,
  groups: mockGroups,
  notifications: mockNotifications,
  goals: mockGoals,
  challenges: mockChallenges,
  isLive: false,

  setLiveUser: (apiUser) => {
    set({
      user: {
        id: apiUser.id,
        name: apiUser.name,
        email: apiUser.email,
        avatar: apiUser.avatar || currentUser.avatar,
        role: apiUser.role || "User",
        monthlyIncome: apiUser.monthlyIncome || 0,
        xp: apiUser.xp || 0,
        level: apiUser.level || "Beginner",
        coins: apiUser.coins || 0,
        streak: apiUser.streak || 0,
        joinedDate: new Date(apiUser.createdAt || Date.now()),
      },
      isLive: true,
    });
  },

  fetchFriends: async () => {
    try {
      const { friends } = await friendService.getAll();
      if (friends && friends.length > 0) {
        set({ friends: friends as any });
      }
    } catch {
      // Keep mock data on failure
    }
  },

  fetchGroups: async () => {
    try {
      const { groups } = await groupService.getAll();
      if (groups && groups.length > 0) {
        set({ groups: groups as any });
      }
    } catch {
      // Keep mock data on failure
    }
  },

  fetchNotifications: async () => {
    try {
      const { notifications } = await notificationService.getAll();
      if (notifications && notifications.length > 0) {
        set({ notifications: notifications as any });
      }
    } catch {
      // Keep mock data on failure
    }
  },

  fetchGoals: async () => {
    try {
      const { goals } = await goalService.getAll();
      if (goals && goals.length > 0) {
        set({ goals: goals as any });
      }
    } catch {
      // Keep mock data on failure
    }
  },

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

  markNotificationRead: (id) => {
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    }));
    // Fire and forget API call
    notificationService.markRead(id).catch(() => {});
  },

  markAllNotificationsRead: () => {
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
    }));
    notificationService.markAllRead().catch(() => {});
  },

  unreadCount: () => get().notifications.filter((n) => !n.read).length,

  completeChallenge: (id) =>
    set((state) => ({
      challenges: state.challenges.map((c) =>
        c.id === id ? { ...c, completed: true, progress: c.target } : c
      ),
    })),

  updateGoalProgress: async (goalId, amount) => {
    set((state) => ({
      goals: state.goals.map((g) =>
        g.id === goalId
          ? { ...g, currentAmount: Math.min(g.currentAmount + amount, g.targetAmount) }
          : g
      ),
    }));
    // Fire API call
    goalService.deposit(goalId, amount).catch(() => {});
  },
}));
