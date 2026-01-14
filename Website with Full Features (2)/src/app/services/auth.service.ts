// src/app/services/auth.service.ts
import { http } from "../lib/http";

type SignInPayload = { email: string; password: string };
type AuthResponse = { content?: { accessToken?: string; token?: string } };

export const authService = {
  async signin(payload: SignInPayload) {
    const res = await http.post<AuthResponse>("/auth/signin", payload);
    const token = res.data?.content?.accessToken || res.data?.content?.token || "";
    if (token) localStorage.setItem("jwt", token); // ✅ lưu đúng key
    return token;
  },

  async signup(payload: { name: string; email: string; password: string; phone: string }) {
    const res = await http.post("/auth/signup", payload);
    return res.data;
  },

  logout() {
    localStorage.removeItem("jwt");
  },

  getToken() {
    return localStorage.getItem("jwt") || "";
  },
};
