/**
 * Auth Service - API calls cho Authentication
 */

import { apiClient } from "./ApiClient.js";
import type {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
} from "../models/Auth.js";
import type { User } from "../models/User.js";

export const AuthService = {
  /**
   * Login user
   */
  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>("/auth/login", data);

    // Store token
    if (response.data.token) {
      localStorage.setItem("auth_token", response.data.token);
    }

    return response.data;
  },

  /**
   * Register new user
   */
  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>("/auth/register", data);

    // Store token
    if (response.data.token) {
      localStorage.setItem("auth_token", response.data.token);
    }

    return response.data;
  },

  /**
   * Get current user info
   */
  async getMe(): Promise<User> {
    const response = await apiClient.get<User>("/auth/me");
    return response.data;
  },

  /**
   * Update password
   */
  async updatePassword(
    currentPassword: string,
    newPassword: string,
  ): Promise<void> {
    await apiClient.patch("/auth/me", {
      current_password: currentPassword,
      password: newPassword,
    });
  },

  /**
   * Logout
   */
  logout(): void {
    localStorage.removeItem("auth_token");
    window.location.href = "/auth.html";
  },

  /**
   * Check if user is logged in
   */
  isLoggedIn(): boolean {
    return !!localStorage.getItem("auth_token");
  },

  /**
   * Get stored token
   */
  getToken(): string | null {
    return localStorage.getItem("auth_token");
  },
};

export default AuthService;
