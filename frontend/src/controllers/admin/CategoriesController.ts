/**
 * Categories Controller — Admin Categories Management
 */

import { AdminService } from "../../api/AdminService.js";
import type {
  AdminCategory,
  AdminCategoryInput,
} from "../../models/AdminProduct.js";
import {
  renderAdminSidebar,
  renderCategoriesTable,
  renderCategoryEditForm,
  renderPagination,
} from "../../views/admin/DashboardView.js";

class AdminCategoriesController {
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
    console.log("[CategoriesController] Init");
    this.renderSidebar();
    this.cacheElements();
    this.bindEvents();
    await this.loadData();
  }

  private renderSidebar(): void {
    const sidebarEl = document.getElementById("admin-sidebar");
    if (sidebarEl) sidebarEl.innerHTML = renderAdminSidebar("categories");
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

      const { categories, pagination } =
        await AdminService.getCategories(params);
      this.totalPages = Math.ceil(pagination.total / pagination.limit) || 1;

      if (this.tableContainer) {
        this.tableContainer.innerHTML = renderCategoriesTable(categories);
      }
      if (this.paginationContainer) {
        this.paginationContainer.innerHTML = renderPagination(
          this.currentPage,
          this.totalPages,
        );
      }
    } catch (error) {
      console.error("[CategoriesController] Load error:", error);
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

    // Table actions (edit / toggle / delete)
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
    if (this.modalTitle) this.modalTitle.textContent = "Thêm danh mục mới";
    if (this.modalBody) this.modalBody.innerHTML = renderCategoryEditForm();
    this.showModal();
  }

  private async openEditModal(id: string): Promise<void> {
    try {
      const category = await AdminService.getCategory(id);
      this.editingId = id;
      if (this.modalTitle) this.modalTitle.textContent = "Sửa danh mục";
      if (this.modalBody)
        this.modalBody.innerHTML = renderCategoryEditForm(category);
      this.showModal();
    } catch (error) {
      console.error("[CategoriesController] Edit error:", error);
      alert("Lỗi tải thông tin danh mục.");
    }
  }

  private async saveEntity(): Promise<void> {
    const data = this.collectFormData();
    if (!data) return;

    try {
      if (this.editingId) {
        await AdminService.updateCategory(this.editingId, data);
      } else {
        await AdminService.createCategory(data);
      }
      this.closeModal();
      await this.loadData();
    } catch (error) {
      console.error("[CategoriesController] Save error:", error);
      alert("Lỗi lưu danh mục.");
    }
  }

  private async toggleStatus(id: string): Promise<void> {
    try {
      const category = await AdminService.getCategory(id);
      await AdminService.updateCategory(id, {
        is_active: !category.is_active,
      });
      await this.loadData();
    } catch (error) {
      console.error("[CategoriesController] Toggle error:", error);
      alert("Lỗi chuyển trạng thái.");
    }
  }

  private async deleteEntity(id: string): Promise<void> {
    if (!confirm("Bạn có chắc muốn xóa danh mục này?")) return;
    try {
      await AdminService.deleteCategory(id);
      await this.loadData();
    } catch (error) {
      console.error("[CategoriesController] Delete error:", error);
      alert("Lỗi xóa danh mục. Có thể đang có sản phẩm thuộc danh mục này.");
    }
  }

  // ------------------------------------------
  // Helpers
  // ------------------------------------------

  private collectFormData(): AdminCategoryInput | null {
    const form = document.getElementById(
      "entity-modal-form",
    ) as HTMLFormElement | null;
    if (!form) return null;

    const name = (
      document.getElementById("ef-name") as HTMLInputElement
    )?.value.trim();
    if (!name) {
      alert("Tên danh mục là bắt buộc.");
      return null;
    }

    return {
      name,
      slug:
        (
          document.getElementById("ef-slug") as HTMLInputElement
        )?.value.trim() || undefined,
      icon_name:
        (
          document.getElementById("ef-icon_name") as HTMLInputElement
        )?.value.trim() || undefined,
      priority:
        parseInt(
          (document.getElementById("ef-priority") as HTMLInputElement)?.value,
        ) || 0,
      show_on_home: (
        document.getElementById("ef-show_on_home") as HTMLInputElement
      )?.checked,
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

export const categoriesController = new AdminCategoriesController();
