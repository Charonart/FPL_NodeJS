/**
 * Gifts Controller — Admin Gifts Management
 */

import { AdminService } from "../../api/AdminService.js";
import type {
  AdminGiftFull,
  AdminGiftInput,
} from "../../models/AdminProduct.js";
import {
  renderAdminSidebar,
  renderGiftsTable,
  renderGiftEditForm,
  renderPagination,
} from "../../views/admin/DashboardView.js";

class AdminGiftsController {
  // DOM references
  private tableContainer: HTMLElement | null = null;
  private paginationContainer: HTMLElement | null = null;
  private searchInput: HTMLInputElement | null = null;
  private statusFilter: HTMLSelectElement | null = null;
  private typeFilter: HTMLSelectElement | null = null;
  private modal: HTMLElement | null = null;
  private modalBody: HTMLElement | null = null;
  private modalTitle: HTMLElement | null = null;

  // List state
  private currentPage = 1;
  private totalPages = 1;
  private searchQuery = "";
  private currentStatus = "";
  private currentType = "";

  // Modal state
  private editingId: string | null = null;

  // ------------------------------------------
  // Initialization
  // ------------------------------------------

  async init(): Promise<void> {
    console.log("[GiftsController] Init");
    this.renderSidebar();
    this.cacheElements();
    this.bindEvents();
    await this.loadData();
  }

  private renderSidebar(): void {
    const sidebarEl = document.getElementById("admin-sidebar");
    if (sidebarEl) sidebarEl.innerHTML = renderAdminSidebar("gifts");
  }

  private cacheElements(): void {
    this.tableContainer = document.getElementById("entity-table");
    this.paginationContainer = document.getElementById("entity-pagination");
    this.searchInput = document.getElementById(
      "search-input",
    ) as HTMLInputElement;
    this.statusFilter = document.getElementById(
      "status-filter",
    ) as HTMLSelectElement;
    this.typeFilter = document.getElementById(
      "type-filter",
    ) as HTMLSelectElement;
    this.modal = document.getElementById("entity-modal");
    this.modalBody = document.getElementById("entity-modal-body");
    this.modalTitle = document.getElementById("entity-modal-title");
  }

  // ------------------------------------------
  // Data Loading
  // ------------------------------------------

  private async loadData(): Promise<void> {
    try {
      if (this.tableContainer) {
        this.tableContainer.innerHTML = '<p class="text-muted">Đang tải...</p>';
      }

      const params: Record<string, any> = {
        page: this.currentPage,
        limit: 20,
      };
      if (this.searchQuery) params.q = this.searchQuery;
      if (this.currentStatus) params.is_active = this.currentStatus;
      if (this.currentType) params.gift_type = this.currentType;

      const { gifts, pagination } = await AdminService.getGiftsManage(params);
      this.totalPages = Math.ceil(pagination.total / pagination.limit) || 1;

      if (this.tableContainer) {
        this.tableContainer.innerHTML = renderGiftsTable(gifts);
      }
      if (this.paginationContainer) {
        this.paginationContainer.innerHTML = renderPagination(
          this.currentPage,
          this.totalPages,
        );
      }
    } catch (error) {
      console.error("[GiftsController] Load error:", error);
      if (this.tableContainer) {
        this.tableContainer.innerHTML =
          '<p class="text-danger">Lỗi tải danh sách.</p>';
      }
    }
  }

  // ------------------------------------------
  // Events
  // ------------------------------------------

  private bindEvents(): void {
    // Search
    const searchForm = document.getElementById("search-form");
    searchForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      this.searchQuery = this.searchInput?.value.trim() || "";
      this.currentPage = 1;
      this.loadData();
    });

    // Status filter
    this.statusFilter?.addEventListener("change", () => {
      this.currentStatus = this.statusFilter?.value || "";
      this.currentPage = 1;
      this.loadData();
    });

    // Type filter
    this.typeFilter?.addEventListener("change", () => {
      this.currentType = this.typeFilter?.value || "";
      this.currentPage = 1;
      this.loadData();
    });

    // Pagination
    this.paginationContainer?.addEventListener("click", (e) => {
      const btn = (e.target as HTMLElement).closest(
        "[data-page]",
      ) as HTMLElement | null;
      if (!btn) return;
      const page = parseInt(btn.getAttribute("data-page") || "1");
      if (page !== this.currentPage) {
        this.currentPage = page;
        this.loadData();
      }
    });

    // Table actions
    this.tableContainer?.addEventListener("click", (e) => {
      const btn = (e.target as HTMLElement).closest(
        "[data-action]",
      ) as HTMLElement | null;
      if (!btn) return;
      const action = btn.getAttribute("data-action");
      const id = btn.getAttribute("data-id");
      if (!id) return;
      switch (action) {
        case "edit":
          this.openEditModal(id);
          break;
        case "toggle":
          this.toggleStatus(id);
          break;
        case "delete":
          this.deleteEntity(id);
          break;
      }
    });

    // Add button
    document
      .getElementById("btn-add-entity")
      ?.addEventListener("click", () => this.openCreateModal());

    // Modal close
    document
      .getElementById("entity-modal-close")
      ?.addEventListener("click", () => this.closeModal());
    document
      .getElementById("entity-modal-cancel")
      ?.addEventListener("click", () => this.closeModal());
    this.modal
      ?.querySelector(".modal__overlay")
      ?.addEventListener("click", () => this.closeModal());

    // Modal save
    document
      .getElementById("entity-modal-save")
      ?.addEventListener("click", () => this.saveEntity());
  }

  // ------------------------------------------
  // Modal CRUD
  // ------------------------------------------

  private openCreateModal(): void {
    this.editingId = null;
    if (this.modalTitle) this.modalTitle.textContent = "Thêm quà tặng mới";
    if (this.modalBody) this.modalBody.innerHTML = renderGiftEditForm();
    this.showModal();
  }

  private async openEditModal(id: string): Promise<void> {
    try {
      const gift = await AdminService.getGift(id);
      this.editingId = id;
      if (this.modalTitle) this.modalTitle.textContent = "Sửa quà tặng";
      if (this.modalBody) this.modalBody.innerHTML = renderGiftEditForm(gift);
      this.showModal();
    } catch (error) {
      console.error("[GiftsController] Edit error:", error);
      alert("Lỗi tải thông tin quà tặng.");
    }
  }

  private async saveEntity(): Promise<void> {
    const data = this.collectFormData();
    if (!data) return;

    try {
      if (this.editingId) {
        await AdminService.updateGift(this.editingId, data);
      } else {
        await AdminService.createGift(data);
      }
      this.closeModal();
      await this.loadData();
    } catch (error) {
      console.error("[GiftsController] Save error:", error);
      alert("Lỗi lưu quà tặng.");
    }
  }

  private async toggleStatus(id: string): Promise<void> {
    try {
      const gift = await AdminService.getGift(id);
      await AdminService.updateGift(id, { is_active: !gift.is_active });
      await this.loadData();
    } catch (error) {
      console.error("[GiftsController] Toggle error:", error);
      alert("Lỗi chuyển trạng thái.");
    }
  }

  private async deleteEntity(id: string): Promise<void> {
    if (!confirm("Bạn có chắc muốn xóa quà tặng này?")) return;
    try {
      await AdminService.deleteGift(id);
      await this.loadData();
    } catch (error) {
      console.error("[GiftsController] Delete error:", error);
      alert("Lỗi xóa quà tặng. Có thể đang được gắn với sản phẩm.");
    }
  }

  // ------------------------------------------
  // Helpers
  // ------------------------------------------

  private collectFormData(): AdminGiftInput | null {
    const name = (
      document.getElementById("ef-name") as HTMLInputElement
    )?.value.trim();
    if (!name) {
      alert("Tên quà tặng là bắt buộc.");
      return null;
    }

    const totalQtyStr = (
      document.getElementById("ef-total_quantity") as HTMLInputElement
    )?.value;
    const maxQtyStr = (
      document.getElementById("ef-max_quantity_per_order") as HTMLInputElement
    )?.value;

    return {
      name,
      description:
        (
          document.getElementById("ef-description") as HTMLTextAreaElement
        )?.value.trim() || undefined,
      image_url:
        (
          document.getElementById("ef-image_url") as HTMLInputElement
        )?.value.trim() || undefined,
      gift_type:
        (document.getElementById("ef-gift_type") as HTMLSelectElement)?.value ||
        "product",
      min_order_value:
        parseFloat(
          (document.getElementById("ef-min_order_value") as HTMLInputElement)
            ?.value,
        ) || 0,
      total_quantity: totalQtyStr ? parseInt(totalQtyStr) : undefined,
      max_quantity_per_order: maxQtyStr ? parseInt(maxQtyStr) : undefined,
      start_date:
        (document.getElementById("ef-start_date") as HTMLInputElement)?.value ||
        undefined,
      end_date:
        (document.getElementById("ef-end_date") as HTMLInputElement)?.value ||
        undefined,
      is_active: (document.getElementById("ef-is_active") as HTMLInputElement)
        ?.checked,
    };
  }

  private showModal(): void {
    if (this.modal) this.modal.style.display = "flex";
  }

  private closeModal(): void {
    if (this.modal) this.modal.style.display = "none";
    this.editingId = null;
  }
}

export const giftsController = new AdminGiftsController();
