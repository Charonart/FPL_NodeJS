/**
 * Auth Service - API calls cho Authentication
 */
import type { LoginRequest, RegisterRequest, AuthResponse } from "../models/Auth.js";
import type { User } from "../models/User.js";
export declare const AuthService: {
    /**
     * Login user
     */
    login(data: LoginRequest): Promise<AuthResponse>;
    /**
     * Register new user
     */
    register(data: RegisterRequest): Promise<AuthResponse>;
    /**
     * Get current user info
     */
    getMe(): Promise<User>;
    /**
     * Update password
     */
    updatePassword(currentPassword: string, newPassword: string): Promise<void>;
    /**
     * Logout
     */
    logout(): void;
    /**
     * Check if user is logged in
     */
    isLoggedIn(): boolean;
    /**
     * Get stored token
     */
    getToken(): string | null;
};
export default AuthService;
//# sourceMappingURL=AuthService.d.ts.map