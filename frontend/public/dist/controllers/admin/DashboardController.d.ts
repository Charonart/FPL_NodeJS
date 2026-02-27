/**
 * Dashboard Controller - Logic cho Admin Dashboard
 */
declare class DashboardController {
    private statsContainer;
    private ordersContainer;
    private productsContainer;
    /**
     * Initialize dashboard
     */
    init(): Promise<void>;
    /**
     * Load dashboard statistics
     */
    private loadDashboardData;
    /**
     * Render dashboard with data
     */
    private renderDashboard;
    /**
     * Render fallback when API fails
     */
    private renderFallbackDashboard;
    /**
     * Setup event listeners
     */
    private setupEventListeners;
    /**
     * Handle logout
     */
    private handleLogout;
}
export declare const dashboardController: DashboardController;
export default DashboardController;
//# sourceMappingURL=DashboardController.d.ts.map