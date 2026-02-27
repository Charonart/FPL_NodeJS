/**
 * Categories Controller — Admin Categories Management
 */
import { AdminService } from "../../api/AdminService.js";
import { renderAdminSidebar, renderCategoriesTable, renderCategoryEditForm, renderPagination, } from "../../views/admin/DashboardView.js";
class AdminCategoriesController {
    constructor() {
        // DOM references
        this.tableContainer = null;
        this.paginationContainer = null;
        this.searchInput = null;
        this.statusFilter = null;
        this.modal = null;
        this.modalBody = null;
        this.modalTitle = null;
        // List state
        this.currentPage = 1;
        this.totalPages = 1;
        this.searchQuery = "";
        this.currentStatus = "";
        // Modal state
        this.editingId = null;
    }
    // ------------------------------------------
    // Initialization
    // ------------------------------------------
    async init() {
        console.log("[CategoriesController] Init");
        this.renderSidebar();
        this.cacheElements();
        this.bindEvents();
        await this.loadData();
    }
    renderSidebar() {
        const sidebarEl = document.getElementById("admin-sidebar");
        if (sidebarEl)
            sidebarEl.innerHTML = renderAdminSidebar("categories");
    }
    cacheElements() {
        this.tableContainer = document.getElementById("entity-table");
        this.paginationContainer = document.getElementById("entity-pagination");
        this.searchInput = document.getElementById("search-input");
        this.statusFilter = document.getElementById("status-filter");
        this.modal = document.getElementById("entity-modal");
        this.modalBody = document.getElementById("entity-modal-body");
        this.modalTitle = document.getElementById("entity-modal-title");
    }
    // ------------------------------------------
    // Data Loading
    // ------------------------------------------
    async loadData() {
        try {
            if (this.tableContainer) {
                this.tableContainer.innerHTML = '<p class="text-muted">Đang tải...</p>';
            }
            const params = {
                page: this.currentPage,
                limit: 20,
            };
            if (this.searchQuery)
                params.q = this.searchQuery;
            if (this.currentStatus)
                params.is_active = this.currentStatus;
            const { categories, pagination } = await AdminService.getCategories(params);
            this.totalPages = Math.ceil(pagination.total / pagination.limit) || 1;
            if (this.tableContainer) {
                this.tableContainer.innerHTML = renderCategoriesTable(categories);
            }
            if (this.paginationContainer) {
                this.paginationContainer.innerHTML = renderPagination(this.currentPage, this.totalPages);
            }
        }
        catch (error) {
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
    bindEvents() {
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
            const btn = e.target.closest("[data-page]");
            if (!btn)
                return;
            const page = parseInt(btn.getAttribute("data-page") || "1");
            if (page !== this.currentPage) {
                this.currentPage = page;
                this.loadData();
            }
        });
        // Table actions (edit / toggle / delete)
        this.tableContainer?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-action]");
            if (!btn)
                return;
            const action = btn.getAttribute("data-action");
            const id = btn.getAttribute("data-id");
            if (!id)
                return;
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
    openCreateModal() {
        this.editingId = null;
        if (this.modalTitle)
            this.modalTitle.textContent = "Thêm danh mục mới";
        if (this.modalBody)
            this.modalBody.innerHTML = renderCategoryEditForm();
        this.showModal();
    }
    async openEditModal(id) {
        try {
            const category = await AdminService.getCategory(id);
            this.editingId = id;
            if (this.modalTitle)
                this.modalTitle.textContent = "Sửa danh mục";
            if (this.modalBody)
                this.modalBody.innerHTML = renderCategoryEditForm(category);
            this.showModal();
        }
        catch (error) {
            console.error("[CategoriesController] Edit error:", error);
            alert("Lỗi tải thông tin danh mục.");
        }
    }
    async saveEntity() {
        const data = this.collectFormData();
        if (!data)
            return;
        try {
            if (this.editingId) {
                await AdminService.updateCategory(this.editingId, data);
            }
            else {
                await AdminService.createCategory(data);
            }
            this.closeModal();
            await this.loadData();
        }
        catch (error) {
            console.error("[CategoriesController] Save error:", error);
            alert("Lỗi lưu danh mục.");
        }
    }
    async toggleStatus(id) {
        try {
            const category = await AdminService.getCategory(id);
            await AdminService.updateCategory(id, {
                is_active: !category.is_active,
            });
            await this.loadData();
        }
        catch (error) {
            console.error("[CategoriesController] Toggle error:", error);
            alert("Lỗi chuyển trạng thái.");
        }
    }
    async deleteEntity(id) {
        if (!confirm("Bạn có chắc muốn xóa danh mục này?"))
            return;
        try {
            await AdminService.deleteCategory(id);
            await this.loadData();
        }
        catch (error) {
            console.error("[CategoriesController] Delete error:", error);
            alert("Lỗi xóa danh mục. Có thể đang có sản phẩm thuộc danh mục này.");
        }
    }
    // ------------------------------------------
    // Helpers
    // ------------------------------------------
    collectFormData() {
        const form = document.getElementById("entity-modal-form");
        if (!form)
            return null;
        const name = document.getElementById("ef-name")?.value.trim();
        if (!name) {
            alert("Tên danh mục là bắt buộc.");
            return null;
        }
        return {
            name,
            slug: document.getElementById("ef-slug")?.value.trim() || undefined,
            icon_name: document.getElementById("ef-icon_name")?.value.trim() || undefined,
            priority: parseInt(document.getElementById("ef-priority")?.value) || 0,
            show_on_home: document.getElementById("ef-show_on_home")?.checked,
            is_active: document.getElementById("ef-is_active")
                ?.checked,
        };
    }
    showModal() {
        if (this.modal)
            this.modal.style.display = "flex";
    }
    closeModal() {
        if (this.modal)
            this.modal.style.display = "none";
        this.editingId = null;
    }
}
export const categoriesController = new AdminCategoriesController();
//# sourceMappingURL=CategoriesController.js.map