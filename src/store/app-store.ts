import { create } from "zustand";

interface AppState {
  hasSeenSplash: boolean;
  hasSeenWelcome: boolean;
  activeTab: string;
  setSplashSeen: () => void;
  setWelcomeSeen: () => void;
  setActiveTab: (tab: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  hasSeenSplash: false,
  hasSeenWelcome: false,
  activeTab: "home",
  setSplashSeen: () => set({ hasSeenSplash: true }),
  setWelcomeSeen: () => set({ hasSeenWelcome: true }),
  setActiveTab: (tab) => set({ activeTab: tab }),
}));
