import { create } from "zustand";
import { Expense } from "@/types";
import { expenses } from "@/mock/expenses";

interface ExpenseState {
  expenses: Expense[];
  addExpense: (expense: Expense) => void;
  getRecentExpenses: (count?: number) => Expense[];
  getMonthlyTotal: () => number;
  getTodayTotal: () => number;
}

export const useExpenseStore = create<ExpenseState>((set, get) => ({
  expenses,
  
  addExpense: (expense) =>
    set((state) => ({
      expenses: [expense, ...state.expenses],
    })),
  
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
