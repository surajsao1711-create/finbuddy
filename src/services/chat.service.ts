import { api } from "./api-client";
import { ChatMessage } from "@/types";

export const chatService = {
  async sendMessage(message: string) {
    return api.post<{ message: string }>("/api/chat", { message });
  },

  async getHistory(limit?: number) {
    const qs = limit ? `?limit=${limit}` : "";
    return api.get<{ messages: ChatMessage[] }>(`/api/chat/history${qs}`);
  },

  async clearHistory() {
    return api.delete("/api/chat/history");
  },
};
