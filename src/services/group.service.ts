import { api } from "./api-client";

export const groupService = {
  async getAll() {
    return api.get<{ groups: any[] }>("/api/groups");
  },

  async getById(id: string) {
    return api.get<{ group: any }>(`/api/groups/${id}`);
  },

  async create(data: {
    name: string;
    emoji?: string;
    category?: string;
    memberIds?: string[];
  }) {
    return api.post("/api/groups", data);
  },

  async addMember(groupId: string, userId: string) {
    return api.post(`/api/groups/${groupId}/members`, { userId });
  },
};
