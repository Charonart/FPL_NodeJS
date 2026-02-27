/**
 * Admin Service - API calls cho Admin Dashboard
 */
export interface DashboardStats {
    totalProducts: number;
    totalOrders: number;
    totalRevenue: number;
    totalUsers: number;
    recentOrders: Array<{
        id: string;
        user_name: string;
        total_amount: number;
        status: string;
        created_at: string;
    }>;
    topProducts: Array<{
        id: string;
        name: string;
        sold_count: number;
        revenue: number;
    }>;
}
export interface AdminProduct {
    id: string;
    name: string;
    slug: string;
    sku: string | null;
    price: number;
    original_price: number | null;
    is_active: boolean;
    is_featured: boolean;
    is_new: boolean;
    sold_count: number;
    created_at: string;
    brand?: {
        name: string;
    };
    category?: {
        name: string;
    };
    images?: Array<{
        image_url: string;
        is_primary: boolean;
    }>;
}
export interface AdminProductListParams {
    page?: number;
    limit?: number;
    q?: string;
    category_id?: string;
    is_active?: boolean;
}
export declare const AdminService: {
    /**
     * Get dashboard statistics
     */
    getDashboardStats(): Promise<DashboardStats>;
    /**
     * Get products list (admin)
     */
    getProducts(params?: AdminProductListParams): Promise<{
        products: AdminProduct[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
    /**
     * Get single product
     */
    getProduct(id: string): Promise<AdminProduct>;
    /**
     * Create product
     */
    createProduct(data: Partial<AdminProduct>): Promise<AdminProduct>;
    /**
     * Update product
     */
    updateProduct(id: string, data: Partial<AdminProduct>): Promise<AdminProduct>;
    /**
     * Delete product
     */
    deleteProduct(id: string): Promise<void>;
    /**
     * Toggle product active status
     */
    toggleProductStatus(id: string, isActive: boolean): Promise<AdminProduct>;
};
export default AdminService;
//# sourceMappingURL=AdminService.d.ts.map