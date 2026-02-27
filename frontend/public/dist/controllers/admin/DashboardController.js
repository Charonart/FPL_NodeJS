/**
 * Dashboard Controller - Logic cho Admin Dashboard
 */
import { AdminService } from "../../api/AdminService.js";
import { renderAdminSidebar, renderStatsCards, renderRecentOrders, renderTopProducts, } from "../../views/admin/DashboardView.js";
class DashboardController {
    constructor() {
        this.statsContainer = null;
        this.ordersContainer = null;
        this.productsContainer = null;
    }
    /**
     * Initialize dashboard
     */
    async init() {
        console.log("[DashboardController] Initializing...");
        // Render sidebar
        const sidebarContainer = document.getElementById("admin-sidebar");
        if (sidebarContainer) {
            sidebarContainer.innerHTML = renderAdminSidebar("dashboard");
        }
        // Get content containers
        this.statsContainer = document.getElementById("stats-section");
        this.ordersContainer = document.getElementById("recent-orders");
        this.productsContainer = document.getElementById("top-products");
        // Load dashboard data
        await this.loadDashboardData();
        // Setup event listeners
        this.setupEventListeners();
        console.log("[DashboardController] Initialized successfully");
    }
    /**
     * Load dashboard statistics
     */
    async loadDashboardData() {
        try {
            const stats = await AdminService.getDashboardStats();
            this.renderDashboard(stats);
        }
        catch (error) {
            console.error("[DashboardController] Error loading dashboard:", error);
            this.renderFallbackDashboard();
        }
    }
    /**
     * Render dashboard with data
     */
    renderDashboard(stats) {
        if (this.statsContainer) {
            this.statsContainer.innerHTML = renderStatsCards(stats);
        }
        if (this.ordersContainer) {
            this.ordersContainer.innerHTML = renderRecentOrders(stats.recentOrders);
        }
        if (this.productsContainer) {
            this.productsContainer.innerHTML = renderTopProducts(stats.topProducts);
        }
    }
    /**
     * Render fallback when API fails
     */
    renderFallbackDashboard() {
        const fallbackStats = {
            totalProducts: 0,
            totalOrders: 0,
            totalRevenue: 0,
            totalUsers: 0,
            recentOrders: [],
            topProducts: [],
        };
        this.renderDashboard(fallbackStats);
    }
    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Logout button
        const logoutBtn = document.getElementById("logout-btn");
        if (logoutBtn) {
            logoutBtn.addEventListener("click", (e) => {
                e.preventDefault();
                this.handleLogout();
            });
        }
    }
    /**
     * Handle logout
     */
    handleLogout() {
        localStorage.removeItem("auth_token");
        window.location.href = "/auth.html";
    }
}
export const dashboardController = new DashboardController();
export default DashboardController;
//# sourceMappingURL=DashboardController.js.map