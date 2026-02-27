/**
 * Auth Models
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
        is_admin: boolean;
    };
}
//# sourceMappingURL=Auth.d.ts.map