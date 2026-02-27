/**
 * Orders Controller - Logic cho Admin Orders Management
 */

import { AdminService } from "../../api/AdminService.js";
import type { AdminOrder } from "../../models/AdminOrder.js";
import {
  renderAdminSidebar,
  renderOrdersTable,
  renderOrderDetail,
  renderPagination,
} from "../../views/admin/DashboardView.js";

class OrdersController {
  private tableContainer: HTMLElement | null = null;
  private paginationContainer: HTMLElement | null = null;
  private statusFilter: HTMLSelectElement | null = null;
  private modal: HTMLElement | null = null;
  private modalContent: HTMLElement | null = null;

  private currentPage: number = 1;
  private totalPages: number = 1;
  private currentStatus: string = "";
  private currentOrderId: string = "";

  /**
   * Initialize orders page
   */
  async init(): Promise<void> {
    console.log("[OrdersController] Initializing...");

    // Render sidebar
    const sidebarContainer = document.getElementById("admin-sidebar");
    if (sidebarContainer) {
      sidebarContainer.innerHTML = renderAdminSidebar("orders");
    }

    // Get containers
    this.tableContainer = document.getElementById("orders-table");
    this.paginationContainer = document.getElementById("orders-pagination");
    this.statusFilter = document.getElementById(
      "status-filter",
    ) as HTMLSelectElement;
    this.modal = document.getElementById("order-modal");
    this.modalContent = document.getElementById("order-detail");

    // Load orders
    await this.loadOrders();

    // Setup event listeners
    this.setupEventListeners();

    console.log("[OrdersController] Initialized successfully");
  }

  /**
   * Load orders with current filters
   */
  private async loadOrders(): Promise<void> {
    try {
      const params: { page: number; limit: number; status?: string } = {
        page: this.currentPage,
        limit: 15,
      };

      if (this.currentStatus) {
        params.status = this.currentStatus;
      }

      const result = await AdminService.getOrders(params);

      if (this.tableContainer) {
        this.tableContainer.innerHTML = renderOrdersTable(result.orders);
      }

      this.totalPages = result.pagination.totalPages;

      if (this.paginationContainer && this.totalPages > 1) {
        this.paginationContainer.innerHTML = renderPagination(
          this.currentPage,
          this.totalPages,
        );
      }
    } catch (error) {
      console.error("[OrdersController] Error loading orders:", error);
      if (this.tableContainer) {
        this.tableContainer.innerHTML = `<p class="text-muted">Không thể tải danh sách đơn hàng.</p>`;
      }
    }
  }

  /**
   * Setup event listeners
   */
  private setupEventListeners(): void {
    // Status filter
    if (this.statusFilter) {
      this.statusFilter.addEventListener("change", () => {
        this.currentStatus = this.statusFilter?.value || "";
        this.currentPage = 1;
        this.loadOrders();
      });
    }

    // Pagination clicks
    document.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;
      const pageBtn = target.closest("[data-page]");

      if (pageBtn) {
        const page = parseInt(pageBtn.getAttribute("data-page") || "1");
        if (page >= 1 && page <= this.totalPages) {
          this.currentPage = page;
          this.loadOrders();
        }
      }
    });

    // Table row click (view detail)
    document.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;
      const viewBtn = target.closest('[data-action="view"]');

      if (viewBtn) {
        const orderId = viewBtn.getAttribute("data-id");
        if (orderId) {
          this.showOrderDetail(orderId);
        }
      }
    });

    // Modal close
    const modalClose = document.getElementById("modal-close");
    const modalCancel = document.getElementById("modal-cancel");
    const modalOverlay = this.modal?.querySelector(".modal__overlay");

    [modalClose, modalCancel, modalOverlay].forEach((el) => {
      el?.addEventListener("click", () => this.closeModal());
    });

    // Status update
    const statusUpdate = document.getElementById(
      "order-status-update",
    ) as HTMLSelectElement;
    if (statusUpdate) {
      statusUpdate.addEventListener("change", async () => {
        const newStatus = statusUpdate.value;
        if (newStatus && this.currentOrderId) {
          await this.updateOrderStatus(this.currentOrderId, newStatus);
          statusUpdate.value = "";
        }
      });
    }

    // Logout button
    const logoutBtn = document.getElementById("logout-btn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", (e) => {
        e.preventDefault();
        localStorage.removeItem("auth_token");
        window.location.href = "/auth.html";
      });
    }
  }

  /**
   * Show order detail modal
   */
  private async showOrderDetail(orderId: string): Promise<void> {
    try {
      this.currentOrderId = orderId;
      const order = await AdminService.getOrder(orderId);

      if (this.modalContent) {
        this.modalContent.innerHTML = renderOrderDetail(order);
      }

      if (this.modal) {
        this.modal.style.display = "flex";
      }
    } catch (error) {
      console.error("[OrdersController] Error loading order detail:", error);
      alert("Không thể tải chi tiết đơn hàng.");
    }
  }

  /**
   * Close modal
   */
  private closeModal(): void {
    if (this.modal) {
      this.modal.style.display = "none";
    }
    this.currentOrderId = "";
  }

  /**
   * Update order status
   */
  private async updateOrderStatus(
    orderId: string,
    status: string,
  ): Promise<void> {
    try {
      await AdminService.updateOrderStatus(orderId, status);
      this.closeModal();
      await this.loadOrders();
    } catch (error) {
      console.error("[OrdersController] Error updating order status:", error);
      alert("Có lỗi xảy ra khi cập nhật trạng thái.");
    }
  }
}

export const ordersController = new OrdersController();
export default OrdersController;
