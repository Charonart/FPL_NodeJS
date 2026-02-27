/**
 * Auth Service - API calls cho Authentication
 */
import { apiClient } from "./ApiClient.js";
export const AuthService = {
    /**
     * Login user
     */
    async login(data) {
        const response = await apiClient.post("/auth/login", data);
        // Store token
        if (response.data.token) {
            localStorage.setItem("auth_token", response.data.token);
        }
        return response.data;
    },
    /**
     * Register new user
     */
    async register(data) {
        const response = await apiClient.post("/auth/register", data);
        // Store token
        if (response.data.token) {
            localStorage.setItem("auth_token", response.data.token);
        }
        return response.data;
    },
    /**
     * Get current user info
     */
    async getMe() {
        const response = await apiClient.get("/auth/me");
        return response.data;
    },
    /**
     * Update password
     */
    async updatePassword(currentPassword, newPassword) {
        await apiClient.patch("/auth/me", {
            current_password: currentPassword,
            password: newPassword,
        });
    },
    /**
     * Logout
     */
    logout() {
        localStorage.removeItem("auth_token");
        window.location.href = "/auth.html";
    },
    /**
     * Check if user is logged in
     */
    isLoggedIn() {
        return !!localStorage.getItem("auth_token");
    },
    /**
     * Get stored token
     */
    getToken() {
        return localStorage.getItem("auth_token");
    },
};
export default AuthService;
//# sourceMappingURL=AuthService.js.map