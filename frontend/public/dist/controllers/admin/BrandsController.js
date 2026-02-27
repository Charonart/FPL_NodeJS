/**
 * Brands Controller — Admin Brands Management
 */
import { AdminService } from "../../api/AdminService.js";
import { renderAdminSidebar, renderBrandsTable, renderBrandEditForm, renderPagination, } from "../../views/admin/DashboardView.js";
class AdminBrandsController {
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
        console.log("[BrandsController] Init");
        this.renderSidebar();
        this.cacheElements();
        this.bindEvents();
        await this.loadData();
    }
    renderSidebar() {
        const sidebarEl = document.getElementById("admin-sidebar");
        if (sidebarEl)
            sidebarEl.innerHTML = renderAdminSidebar("brands");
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
            const { brands, pagination } = await AdminService.getBrands(params);
            this.totalPages = Math.ceil(pagination.total / pagination.limit) || 1;
            if (this.tableContainer) {
                this.tableContainer.innerHTML = renderBrandsTable(brands);
            }
            if (this.paginationContainer) {
                this.paginationContainer.innerHTML = renderPagination(this.currentPage, this.totalPages);
            }
        }
        catch (error) {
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
        // Table actions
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
            this.modalTitle.textContent = "Thêm thương hiệu mới";
        if (this.modalBody)
            this.modalBody.innerHTML = renderBrandEditForm();
        this.showModal();
    }
    async openEditModal(id) {
        try {
            const brand = await AdminService.getBrand(id);
            this.editingId = id;
            if (this.modalTitle)
                this.modalTitle.textContent = "Sửa thương hiệu";
            if (this.modalBody)
                this.modalBody.innerHTML = renderBrandEditForm(brand);
            this.showModal();
        }
        catch (error) {
            console.error("[BrandsController] Edit error:", error);
            alert("Lỗi tải thông tin thương hiệu.");
        }
    }
    async saveEntity() {
        const data = this.collectFormData();
        if (!data)
            return;
        try {
            if (this.editingId) {
                await AdminService.updateBrand(this.editingId, data);
            }
            else {
                await AdminService.createBrand(data);
            }
            this.closeModal();
            await this.loadData();
        }
        catch (error) {
            console.error("[BrandsController] Save error:", error);
            alert("Lỗi lưu thương hiệu.");
        }
    }
    async toggleStatus(id) {
        try {
            const brand = await AdminService.getBrand(id);
            await AdminService.updateBrand(id, { is_active: !brand.is_active });
            await this.loadData();
        }
        catch (error) {
            console.error("[BrandsController] Toggle error:", error);
            alert("Lỗi chuyển trạng thái.");
        }
    }
    async deleteEntity(id) {
        if (!confirm("Bạn có chắc muốn xóa thương hiệu này?"))
            return;
        try {
            await AdminService.deleteBrand(id);
            await this.loadData();
        }
        catch (error) {
            console.error("[BrandsController] Delete error:", error);
            alert("Lỗi xóa thương hiệu. Có thể đang có sản phẩm thuộc thương hiệu này.");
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
            alert("Tên thương hiệu là bắt buộc.");
            return null;
        }
        return {
            name,
            slug: document.getElementById("ef-slug")?.value.trim() || undefined,
            logo_url: document.getElementById("ef-logo_url")?.value.trim() || undefined,
            featured: document.getElementById("ef-featured")
                ?.checked,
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
export const brandsController = new AdminBrandsController();
//# sourceMappingURL=BrandsController.js.map