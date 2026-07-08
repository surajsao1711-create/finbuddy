import { api } from "./api-client";

export const goalService = {
  async getAll() {
    return api.get<{ goals: any[] }>("/api/goals");
  },

  async create(data: {
    title: string;
    emoji?: string;
    category?: string;
    targetAmount: number;
    deadline?: string;
    milestones?: { title: string; amount: number }[];
  }) {
    return api.post("/api/goals", data);
  },

  async deposit(goalId: string, amount: number) {
    return api.post(`/api/goals/${goalId}/deposit`, { amount });
  },

  async delete(goalId: string) {
    return api.delete(`/api/goals/${goalId}`);
  },
};
