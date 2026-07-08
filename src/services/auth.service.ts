import { api, setToken, clearToken } from "./api-client";

interface AuthResponse {
  user: {
    id: string;
    name: string;
    email: string;
    avatar: string;
    role: string;
    xp: number;
    level: string;
    coins: number;
    streak: number;
    monthlyIncome: number;
  };
  token: string;
}

export const authService = {
  async register(data: {
    name: string;
    email: string;
    password: string;
    role?: string;
    monthlyIncome?: number;
  }): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>("/api/auth/register", data);
    setToken(response.token);
    return response;
  },

  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>("/api/auth/login", {
      email,
      password,
    });
    setToken(response.token);
    return response;
  },

  async getMe() {
    return api.get<{ user: AuthResponse["user"] }>("/api/auth/me");
  },

  logout() {
    clearToken();
  },

  isAuthenticated(): boolean {
    if (typeof window === "undefined") return false;
    return !!localStorage.getItem("finbuddy-token");
  },
};
