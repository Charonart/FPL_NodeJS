/**
 * Dashboard Model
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
//# sourceMappingURL=Dashboard.d.ts.map