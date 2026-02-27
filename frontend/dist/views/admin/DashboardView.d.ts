/**
 * Admin Dashboard View - Render admin dashboard components
 */
import type { DashboardStats, AdminProduct } from '../../api/AdminService.js';
/**
 * Render sidebar navigation
 */
export declare function renderAdminSidebar(activePage?: string): string;
/**
 * Render stats cards
 */
export declare function renderStatsCards(stats: DashboardStats): string;
/**
 * Render recent orders table
 */
export declare function renderRecentOrders(orders: DashboardStats['recentOrders']): string;
/**
 * Render top products
 */
export declare function renderTopProducts(products: DashboardStats['topProducts']): string;
/**
 * Render products table (admin)
 */
export declare function renderProductsTable(products: AdminProduct[]): string;
/**
 * Render pagination
 */
export declare function renderPagination(current: number, total: number): string;
declare const _default: {
    renderAdminSidebar: typeof renderAdminSidebar;
    renderStatsCards: typeof renderStatsCards;
    renderRecentOrders: typeof renderRecentOrders;
    renderTopProducts: typeof renderTopProducts;
    renderProductsTable: typeof renderProductsTable;
    renderPagination: typeof renderPagination;
};
export default _default;
//# sourceMappingURL=DashboardView.d.ts.map