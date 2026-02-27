export interface User {
    id: string;
    email: string;
    password_hash: string;
    full_name: string | null;
    phone_number: string | null;
    is_active: boolean;
    is_admin: boolean;
    created_at: Date;
    updated_at: Date;
}
export declare class UserModel {
    static findByEmail(email: string): Promise<User | null>;
    static findById(id: string): Promise<User | null>;
    static create(data: {
        email: string;
        password_hash: string;
        full_name?: string;
        phone_number?: string;
    }): Promise<User>;
}
//# sourceMappingURL=UserModel.d.ts.map