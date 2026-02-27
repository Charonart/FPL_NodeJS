/**
 * Auth Service - API calls cho Authentication
 */
export interface LoginRequest {
    email: string;
    password: string;
}
export interface RegisterRequest {
    email: string;
    password: string;
    full_name: string;
    phone_number?: string;
}
export interface AuthResponse {
    token: string;
    user: {
        id: string;
        email: string;
        full_name: string;
        role: 'user' | 'admin';
    };
}
export interface User {
    id: string;
    email: string;
    full_name: string;
    phone_number?: string;
    role: 'user' | 'admin';
    created_at: string;
}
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