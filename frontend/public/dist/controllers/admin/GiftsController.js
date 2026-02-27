/**
 * Gifts Controller — Admin Gifts Management
 */
import { AdminService } from "../../api/AdminService.js";
import { renderAdminSidebar, renderGiftsTable, renderGiftEditForm, renderPagination, } from "../../views/admin/DashboardView.js";
class AdminGiftsController {
    constructor() {
        // DOM references
        this.tableContainer = null;
        this.paginationContainer = null;
        this.searchInput = null;
        this.statusFilter = null;
        this.typeFilter = null;
        this.modal = null;
        this.modalBody = null;
        this.modalTitle = null;
        // List state
        this.currentPage = 1;
        this.totalPages = 1;
        this.searchQuery = "";
        this.currentStatus = "";
        this.currentType = "";
        // Modal state
        this.editingId = null;
    }
    // ------------------------------------------
    // Initialization
    // ------------------------------------------
    async init() {
        console.log("[GiftsController] Init");
        this.renderSidebar();
        this.cacheElements();
        this.bindEvents();
        await this.loadData();
    }
    renderSidebar() {
        const sidebarEl = document.getElementById("admin-sidebar");
        if (sidebarEl)
            sidebarEl.innerHTML = renderAdminSidebar("gifts");
    }
    cacheElements() {
        this.tableContainer = document.getElementById("entity-table");
        this.paginationContainer = document.getElementById("entity-pagination");
        this.searchInput = document.getElementById("search-input");
        this.statusFilter = document.getElementById("status-filter");
        this.typeFilter = document.getElementById("type-filter");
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
            if (this.currentType)
                params.gift_type = this.currentType;
            const { gifts, pagination } = await AdminService.getGiftsManage(params);
            this.totalPages = Math.ceil(pagination.total / pagination.limit) || 1;
            if (this.tableContainer) {
                this.tableContainer.innerHTML = renderGiftsTable(gifts);
            }
            if (this.paginationContainer) {
                this.paginationContainer.innerHTML = renderPagination(this.currentPage, this.totalPages);
            }
        }
        catch (error) {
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
        // Type filter
        this.typeFilter?.addEventListener("change", () => {
            this.currentType = this.typeFilter?.value || "";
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
            this.modalTitle.textContent = "Thêm quà tặng mới";
        if (this.modalBody)
            this.modalBody.innerHTML = renderGiftEditForm();
        this.showModal();
    }
    async openEditModal(id) {
        try {
            const gift = await AdminService.getGift(id);
            this.editingId = id;
            if (this.modalTitle)
                this.modalTitle.textContent = "Sửa quà tặng";
            if (this.modalBody)
                this.modalBody.innerHTML = renderGiftEditForm(gift);
            this.showModal();
        }
        catch (error) {
            console.error("[GiftsController] Edit error:", error);
            alert("Lỗi tải thông tin quà tặng.");
        }
    }
    async saveEntity() {
        const data = this.collectFormData();
        if (!data)
            return;
        try {
            if (this.editingId) {
                await AdminService.updateGift(this.editingId, data);
            }
            else {
                await AdminService.createGift(data);
            }
            this.closeModal();
            await this.loadData();
        }
        catch (error) {
            console.error("[GiftsController] Save error:", error);
            alert("Lỗi lưu quà tặng.");
        }
    }
    async toggleStatus(id) {
        try {
            const gift = await AdminService.getGift(id);
            await AdminService.updateGift(id, { is_active: !gift.is_active });
            await this.loadData();
        }
        catch (error) {
            console.error("[GiftsController] Toggle error:", error);
            alert("Lỗi chuyển trạng thái.");
        }
    }
    async deleteEntity(id) {
        if (!confirm("Bạn có chắc muốn xóa quà tặng này?"))
            return;
        try {
            await AdminService.deleteGift(id);
            await this.loadData();
        }
        catch (error) {
            console.error("[GiftsController] Delete error:", error);
            alert("Lỗi xóa quà tặng. Có thể đang được gắn với sản phẩm.");
        }
    }
    // ------------------------------------------
    // Helpers
    // ------------------------------------------
    collectFormData() {
        const name = document.getElementById("ef-name")?.value.trim();
        if (!name) {
            alert("Tên quà tặng là bắt buộc.");
            return null;
        }
        const totalQtyStr = document.getElementById("ef-total_quantity")?.value;
        const maxQtyStr = document.getElementById("ef-max_quantity_per_order")?.value;
        return {
            name,
            description: document.getElementById("ef-description")?.value.trim() || undefined,
            image_url: document.getElementById("ef-image_url")?.value.trim() || undefined,
            gift_type: document.getElementById("ef-gift_type")?.value ||
                "product",
            min_order_value: parseFloat(document.getElementById("ef-min_order_value")
                ?.value) || 0,
            total_quantity: totalQtyStr ? parseInt(totalQtyStr) : undefined,
            max_quantity_per_order: maxQtyStr ? parseInt(maxQtyStr) : undefined,
            start_date: document.getElementById("ef-start_date")?.value ||
                undefined,
            end_date: document.getElementById("ef-end_date")?.value ||
                undefined,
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
export const giftsController = new AdminGiftsController();
//# sourceMappingURL=GiftsController.js.map