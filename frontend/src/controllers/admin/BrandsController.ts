/**
 * Brands Controller — Admin Brands Management
 */

import { AdminService } from "../../api/AdminService.js";
import type { AdminBrand, AdminBrandInput } from "../../models/AdminProduct.js";
import {
  renderAdminSidebar,
  renderBrandsTable,
  renderBrandEditForm,
  renderPagination,
} from "../../views/admin/DashboardView.js";

class AdminBrandsController {
  // DOM references
  private tableContainer: HTMLElement | null = null;
  private paginationContainer: HTMLElement | null = null;
  private searchInput: HTMLInputElement | null = null;
  private statusFilter: HTMLSelectElement | null = null;
  private modal: HTMLElement | null = null;
  private modalBody: HTMLElement | null = null;
  private modalTitle: HTMLElement | null = null;

  // List state
  private currentPage = 1;
  private totalPages = 1;
  private searchQuery = "";
  private currentStatus = "";

  // Modal state
  private editingId: string | null = null;

  // ------------------------------------------
  // Initialization
  // ------------------------------------------

  async init(): Promise<void> {
    console.log("[BrandsController] Init");
    this.renderSidebar();
    this.cacheElements();
    this.bindEvents();
    await this.loadData();
  }

  private renderSidebar(): void {
    const sidebarEl = document.getElementById("admin-sidebar");
    if (sidebarEl) sidebarEl.innerHTML = renderAdminSidebar("brands");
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

      const { brands, pagination } = await AdminService.getBrands(params);
      this.totalPages = Math.ceil(pagination.total / pagination.limit) || 1;

      if (this.tableContainer) {
        this.tableContainer.innerHTML = renderBrandsTable(brands);
      }
      if (this.paginationContainer) {
        this.paginationContainer.innerHTML = renderPagination(
          this.currentPage,
          this.totalPages,
        );
      }
    } catch (error) {
      console.error("[BrandsController] Load error:", error);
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
    if (this.modalTitle) this.modalTitle.textContent = "Thêm thương hiệu mới";
    if (this.modalBody) this.modalBody.innerHTML = renderBrandEditForm();
    this.showModal();
  }

  private async openEditModal(id: string): Promise<void> {
    try {
      const brand = await AdminService.getBrand(id);
      this.editingId = id;
      if (this.modalTitle) this.modalTitle.textContent = "Sửa thương hiệu";
      if (this.modalBody) this.modalBody.innerHTML = renderBrandEditForm(brand);
      this.showModal();
    } catch (error) {
      console.error("[BrandsController] Edit error:", error);
      alert("Lỗi tải thông tin thương hiệu.");
    }
  }

  private async saveEntity(): Promise<void> {
    const data = this.collectFormData();
    if (!data) return;

    try {
      if (this.editingId) {
        await AdminService.updateBrand(this.editingId, data);
      } else {
        await AdminService.createBrand(data);
      }
      this.closeModal();
      await this.loadData();
    } catch (error) {
      console.error("[BrandsController] Save error:", error);
      alert("Lỗi lưu thương hiệu.");
    }
  }

  private async toggleStatus(id: string): Promise<void> {
    try {
      const brand = await AdminService.getBrand(id);
      await AdminService.updateBrand(id, { is_active: !brand.is_active });
      await this.loadData();
    } catch (error) {
      console.error("[BrandsController] Toggle error:", error);
      alert("Lỗi chuyển trạng thái.");
    }
  }

  private async deleteEntity(id: string): Promise<void> {
    if (!confirm("Bạn có chắc muốn xóa thương hiệu này?")) return;
    try {
      await AdminService.deleteBrand(id);
      await this.loadData();
    } catch (error) {
      console.error("[BrandsController] Delete error:", error);
      alert(
        "Lỗi xóa thương hiệu. Có thể đang có sản phẩm thuộc thương hiệu này.",
      );
    }
  }

  // ------------------------------------------
  // Helpers
  // ------------------------------------------

  private collectFormData(): AdminBrandInput | null {
    const form = document.getElementById(
      "entity-modal-form",
    ) as HTMLFormElement | null;
    if (!form) return null;

    const name = (
      document.getElementById("ef-name") as HTMLInputElement
    )?.value.trim();
    if (!name) {
      alert("Tên thương hiệu là bắt buộc.");
      return null;
    }

    return {
      name,
      slug:
        (
          document.getElementById("ef-slug") as HTMLInputElement
        )?.value.trim() || undefined,
      logo_url:
        (
          document.getElementById("ef-logo_url") as HTMLInputElement
        )?.value.trim() || undefined,
      featured: (document.getElementById("ef-featured") as HTMLInputElement)
        ?.checked,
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

export const brandsController = new AdminBrandsController();
