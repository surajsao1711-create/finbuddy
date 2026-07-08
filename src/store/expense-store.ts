import { create } from "zustand";
import { Expense } from "@/types";
import { expenses as mockExpenses } from "@/mock/expenses";
import { expenseService } from "@/services/expense.service";

interface ExpenseState {
  expenses: Expense[];
  isLive: boolean;
  fetchExpenses: () => Promise<void>;
  addExpense: (expense: Expense) => void;
  getRecentExpenses: (count?: number) => Expense[];
  getMonthlyTotal: () => number;
  getTodayTotal: () => number;
}

export const useExpenseStore = create<ExpenseState>((set, get) => ({
  expenses: mockExpenses,
  isLive: false,

  fetchExpenses: async () => {
    try {
      const { expenses } = await expenseService.getAll({ limit: 100 });
      if (expenses && expenses.length > 0) {
        // Map API format to frontend format
        const mapped: Expense[] = expenses.map((e: any) => ({
          id: e.id,
          merchant: e.merchant,
          category: e.category,
          amount: e.amount,
          date: new Date(e.date),
          paymentMethod: e.paymentMethod || "UPI",
          location: e.location,
          tags: e.tags || [],
          aiSummary: e.aiSummary,
          isIncome: e.isIncome || false,
          groupId: e.groupId,
        }));
        set({ expenses: mapped, isLive: true });
      }
    } catch {
      // Keep mock data on failure
    }
  },

  addExpense: async (expense) => {
    set((state) => ({
      expenses: [expense, ...state.expenses],
    }));
    // Fire API call
    try {
      await expenseService.create({
        merchant: expense.merchant,
        category: expense.category,
        amount: expense.amount,
        date: expense.date.toISOString(),
        paymentMethod: expense.paymentMethod,
        location: expense.location,
        tags: expense.tags,
        isIncome: expense.isIncome,
      });
    } catch {
      // Optimistic update already done
    }
  },

  getRecentExpenses: (count = 10) => {
    return get().expenses.filter((e) => !e.isIncome).slice(0, count);
  },

  getMonthlyTotal: () => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    return get()
      .expenses.filter((e) => !e.isIncome && e.date >= startOfMonth)
      .reduce((sum, e) => sum + e.amount, 0);
  },

  getTodayTotal: () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return get()
      .expenses.filter((e) => !e.isIncome && e.date >= today)
      .reduce((sum, e) => sum + e.amount, 0);
  },
}));
