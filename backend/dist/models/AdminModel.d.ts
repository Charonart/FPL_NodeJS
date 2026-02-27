/**
 * AdminModel - Database operations for Admin Dashboard
 */
export declare class AdminModel {
    /**
     * Get dashboard statistics
     */
    static getStats(): Promise<{
        users: number;
        orders: number;
        revenue: number;
        low_stock_products: number;
    }>;
    /**
     * Get recent orders for admin dashboard
     */
    static getRecentOrders(limit?: number): Promise<any[]>;
}
//# sourceMappingURL=AdminModel.d.ts.map