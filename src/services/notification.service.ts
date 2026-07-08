import { api } from "./api-client";
import { Notification } from "@/types";

export const notificationService = {
  async getAll(unreadOnly?: boolean) {
    const qs = unreadOnly ? "?unread=true" : "";
    return api.get<{ notifications: Notification[]; unreadCount: number }>(
      `/api/notifications${qs}`
    );
  },

  async markRead(id: string) {
    return api.patch(`/api/notifications/${id}/read`);
  },

  async markAllRead() {
    return api.post("/api/notifications/read-all");
  },
};
