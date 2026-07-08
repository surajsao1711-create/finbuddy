import { api } from "./api-client";

export const friendService = {
  async getAll() {
    return api.get<{ friends: any[] }>("/api/friends");
  },

  async addFriend(email: string, relationship?: string) {
    return api.post("/api/friends/request", { email, relationship });
  },

  async removeFriend(id: string) {
    return api.delete(`/api/friends/${id}`);
  },
};
