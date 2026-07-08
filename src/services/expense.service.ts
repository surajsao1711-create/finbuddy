import { api } from "./api-client";
import { Expense } from "@/types";

interface ExpenseResponse {
  expenses: Expense[];
}

interface ExpenseSummary {
  month: string;
  totalSpend: number;
  categories: { category: string; total: number; count: number }[];
}

export const expenseService = {
  async getAll(params?: { month?: string; category?: string; limit?: number; offset?: number }) {
    const query = new URLSearchParams();
    if (params?.month) query.set("month", params.month);
    if (params?.category) query.set("category", params.category);
    if (params?.limit) query.set("limit", String(params.limit));
    if (params?.offset) query.set("offset", String(params.offset));
    const qs = query.toString();
    return api.get<ExpenseResponse>(`/api/expenses${qs ? `?${qs}` : ""}`);
  },

  async getSummary(month?: string) {
    const qs = month ? `?month=${month}` : "";
    return api.get<ExpenseSummary>(`/api/expenses/summary${qs}`);
  },

  async create(data: {
    merchant: string;
    category: string;
    amount: number;
    date?: string;
    paymentMethod?: string;
    location?: string;
    tags?: string[];
    isIncome?: boolean;
  }) {
    return api.post<{ expense: Expense }>("/api/expenses", data);
  },

  async delete(id: string) {
    return api.delete(`/api/expenses/${id}`);
  },
};
