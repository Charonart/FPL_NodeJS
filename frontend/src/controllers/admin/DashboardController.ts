/**
 * Dashboard Controller - Logic cho Admin Dashboard
 */

import { AdminService } from "../../api/AdminService.js";
import type { DashboardStats } from "../../models/Dashboard.js";
import {
  renderAdminSidebar,
  renderStatsCards,
  renderRecentOrders,
  renderTopProducts,
} from "../../views/admin/DashboardView.js";

class DashboardController {
  private statsContainer: HTMLElement | null = null;
  private ordersContainer: HTMLElement | null = null;
  private productsContainer: HTMLElement | null = null;

  /**
   * Initialize dashboard
   */
  async init(): Promise<void> {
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
  private async loadDashboardData(): Promise<void> {
    try {
      const stats = await AdminService.getDashboardStats();
      this.renderDashboard(stats);
    } catch (error) {
      console.error("[DashboardController] Error loading dashboard:", error);
      this.renderFallbackDashboard();
    }
  }

  /**
   * Render dashboard with data
   */
  private renderDashboard(stats: DashboardStats): void {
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
  private renderFallbackDashboard(): void {
    const fallbackStats: DashboardStats = {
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
  private setupEventListeners(): void {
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
  private handleLogout(): void {
    localStorage.removeItem("auth_token");
    window.location.href = "/auth.html";
  }
}

export const dashboardController = new DashboardController();
export default DashboardController;
