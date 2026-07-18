// src/services/authService.ts
// Simulates a token-based auth API (e.g. Django REST + JWT/Simple JWT).

import { LoginRequest, LoginResponse, User } from "../interfaces/User";

const MOCK_USER: User = {
  id: 1,
  name: "Demo User",
  email: "demo@example.com",
  token: "mock-jwt-token-abc123",
};

const STORAGE_KEY = "auth_user";

function delay<T>(value: T, ms: number = 350): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export const authService = {
  /** POST /api/auth/login */
  async login(request: LoginRequest): Promise<LoginResponse> {
    if (request.email === MOCK_USER.email && request.password === "password123") {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_USER));
      return delay({ success: true, user: MOCK_USER });
    }
    return delay({ success: false, message: "Invalid email or password." });
  },

  /** POST /api/auth/logout */
  async logout(): Promise<void> {
    sessionStorage.removeItem(STORAGE_KEY);
    return delay(undefined, 150);
  },

  getCurrentUser(): User | null {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  },

  isAuthenticated(): boolean {
    return authService.getCurrentUser() !== null;
  },
};
