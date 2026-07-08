import { api } from "./api-client";

export const splitService = {
  async getAll(status?: "pending" | "settled") {
    const qs = status ? `?status=${status}` : "";
    return api.get<{ splits: any[] }>(`/api/splits${qs}`);
  },

  async create(data: {
    title: string;
    totalAmount: number;
    splitType?: "equal" | "custom" | "percentage";
    groupId?: string;
    participants: { userId: string; amount?: number }[];
  }) {
    return api.post("/api/splits", data);
  },

  async settle(splitId: string) {
    return api.post(`/api/splits/${splitId}/settle`);
  },
};
