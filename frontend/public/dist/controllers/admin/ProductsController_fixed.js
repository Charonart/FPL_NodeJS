/**
 * Products Controller — Admin Products Management with modal edit/create
 */
import { AdminService } from "../../api/AdminService.js";
import { renderAdminSidebar, renderProductsTable, renderPagination, renderProductEditForm, renderProductImagesTab, renderProductVariantsTab, renderProductGiftsTab, } from "../../views/admin/DashboardView.js";
// ============================================
// Controller
// ============================================
class AdminProductsController {
    constructor() {
        // DOM references
        this.tableContainer = null;
        this.paginationContainer = null;
        this.searchInput = null;
        this.categoryFilter = null;
        this.statusFilter = null;
        this.modal = null;
        this.modalBody = null;
        this.modalTitle = null;
        // List state
        this.currentPage = 1;
        this.totalPages = 1;
        this.searchQuery = "";
        this.currentCategoryId = "";
        this.currentStatus = "";
        // Modal state
        this.editingProductId = null;
        this.categories = [];
        this.brands = [];
        // Tab data cache (lazy loaded)
        this.variantsLoaded = false;
        this.giftsLoaded = false;
        this.allGiftsCache = [];
    }
    // ------------------------------------------
    // Initialization
    // ------------------------------------------
    async init() {
        console.log("[ProductsController] Init");
        this.renderSidebar();
        this.cacheElements();
        this.bindEvents();
        await this.loadDropdownData();
        await this.loadProducts();
    }
    renderSidebar() {
        const el = document.getElementById("admin-sidebar");
        if (el)
            el.innerHTML = renderAdminSidebar("products");
    }
    cacheElements() {
        this.tableContainer = document.getElementById("products-table");
        this.paginationContainer = document.getElementById("products-pagination");
        this.searchInput = document.getElementById("search-input");
        this.categoryFilter = document.getElementById("category-filter");
        this.statusFilter = document.getElementById("status-filter");
        this.modal = document.getElementById("product-modal");
        this.modalBody = document.getElementById("product-modal-body");
        this.modalTitle = document.getElementById("product-modal-title");
    }
    // ------------------------------------------
    // Dropdown data
    // ------------------------------------------
    async loadDropdownData() {
        try {
            const [catResponse, brandResponse] = await Promise.all([
                AdminService.getProducts({ limit: 1 }),
                AdminService.getProducts({ limit: 1 }),
            ]);
            // Fetch categories and brands from admin API
            try {
                const catRes = await fetch("/api/v1/admin/categories", {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
                    },
                });
                const catData = await catRes.json();
                this.categories = (catData.data || []).map((c) => ({
                    id: c.id,
                    name: c.name,
                }));
            }
            catch {
                this.categories = [];
            }
            try {
                const brandRes = await fetch("/api/v1/admin/brands", {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
                    },
                });
                const brandData = await brandRes.json();
                this.brands = (brandData.data || []).map((b) => ({
                    id: b.id,
                    name: b.name,
                }));
            }
            catch {
                this.brands = [];
            }
            // Populate category filter
            if (this.categoryFilter && this.categories.length) {
                const opts = this.categories
                    .map((c) => `<option value="${c.id}">${c.name}</option>`)
                    .join("");
                this.categoryFilter.innerHTML =
                    `<option value="">Tất cả danh mục</option>` + opts;
            }
        }
        catch (err) {
            console.error("[ProductsController] Load dropdown data error:", err);
        }
    }
    async loadProducts() {
        if (!this.tableContainer)
            return;
        try {
            const params = {
                page: this.currentPage,
                limit: 20,
            };
            if (this.searchQuery)
                params.q = this.searchQuery;
            if (this.currentCategoryId)
                params.category_id = this.currentCategoryId;
            if (this.currentStatus)
                params.is_active = this.currentStatus === "true";
            const { products, pagination } = await AdminService.getProducts(params);
            this.totalPages = Math.ceil(pagination.total / pagination.limit) || 1;
            this.tableContainer.innerHTML = renderProductsTable(products);
            this.bindTableActions();
            if (this.paginationContainer) {
                this.paginationContainer.innerHTML = renderPagination(pagination.page, this.totalPages);
                this.bindPagination();
            }
        }
        catch (err) {
            console.error("[ProductsController] Load products error:", err);
            this.tableContainer.innerHTML =
                '<p class="text-muted">Lỗi khi tải danh sách sản phẩm.</p>';
        }
    }
    // ------------------------------------------
    // Event Binding
    // ------------------------------------------
    bindEvents() {
        this.bindSearch();
        this.bindFilters();
        this.bindModalControls();
        this.bindLogout();
    }
    bindSearch() {
        document.getElementById("search-form")?.addEventListener("submit", (e) => {
            e.preventDefault();
            this.searchQuery = this.searchInput?.value.trim() || "";
            this.currentPage = 1;
            this.loadProducts();
        });
    }
    bindFilters() {
        this.categoryFilter?.addEventListener("change", () => {
            this.currentCategoryId = this.categoryFilter?.value || "";
            this.currentPage = 1;
            this.loadProducts();
        });
        this.statusFilter?.addEventListener("change", () => {
            this.currentStatus = this.statusFilter?.value || "";
            this.currentPage = 1;
            this.loadProducts();
        });
    }
    bindPagination() {
        this.paginationContainer?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-page]");
            if (btn) {
                const page = parseInt(btn.getAttribute("data-page") || "1");
                if (page >= 1 && page <= this.totalPages) {
                    this.currentPage = page;
                    this.loadProducts();
                }
            }
        });
    }
    bindTableActions() {
        this.tableContainer?.addEventListener("click", (e) => {
            const target = e.target;
            // Edit button
            const editBtn = target.closest(".btn-edit-product");
            if (editBtn) {
                const id = editBtn.getAttribute("data-product-id");
                if (id)
                    this.openEditModal(id);
                return;
            }
            // Toggle status
            const toggleBtn = target.closest(".btn-toggle-status");
            if (toggleBtn) {
                const id = toggleBtn.getAttribute("data-product-id");
                if (id)
                    this.toggleStatus(id);
                return;
            }
            // Delete button
            const deleteBtn = target.closest(".btn-delete-product");
            if (deleteBtn) {
                const id = deleteBtn.getAttribute("data-product-id");
                if (id)
                    this.deleteProduct(id);
            }
        });
    }
    bindModalControls() {
        // Add product button
        document
            .getElementById("btn-add-product")
            ?.addEventListener("click", () => {
            this.openCreateModal();
        });
        // Close buttons
        document
            .getElementById("product-modal-close")
            ?.addEventListener("click", () => this.closeModal());
        document
            .getElementById("product-modal-cancel")
            ?.addEventListener("click", () => this.closeModal());
        // Overlay click
        this.modal
            ?.querySelector(".modal__overlay")
            ?.addEventListener("click", () => this.closeModal());
        // Save button
        document
            .getElementById("product-modal-save")
            ?.addEventListener("click", () => this.handleSave());
    }
    bindLogout() {
        document.getElementById("logout-btn")?.addEventListener("click", (e) => {
            e.preventDefault();
            localStorage.removeItem("auth_token");
            window.location.href = "/auth.html";
        });
    }
    // ------------------------------------------
    // Modal operations
    // ------------------------------------------
    openCreateModal() {
        this.editingProductId = null;
        this.variantsLoaded = false;
        this.giftsLoaded = false;
        if (this.modalTitle)
            this.modalTitle.textContent = "Thêm sản phẩm mới";
        if (this.modalBody) {
            this.modalBody.innerHTML = renderProductEditForm(undefined, this.categories, this.brands);
        }
        this.showModal();
        this.bindTabEvents();
    }
    async openEditModal(productId) {
        try {
            const product = await AdminService.getProduct(productId);
            this.editingProductId = productId;
            this.variantsLoaded = false;
            this.giftsLoaded = false;
            if (this.modalTitle)
                this.modalTitle.textContent = "Sửa sản phẩm";
            if (this.modalBody) {
                this.modalBody.innerHTML = renderProductEditForm(product, this.categories, this.brands);
            }
            this.showModal();
            this.bindTabEvents();
            this.bindImageEvents();
        }
        catch (err) {
            console.error("[ProductsController] Load product error:", err);
            alert("Không thể tải thông tin sản phẩm.");
        }
    }
    showModal() {
        if (this.modal)
            this.modal.style.display = "flex";
    }
    closeModal() {
        if (this.modal)
            this.modal.style.display = "none";
        this.editingProductId = null;
        this.variantsLoaded = false;
        this.giftsLoaded = false;
    }
    // ------------------------------------------
    // Tab switching
    // ------------------------------------------
    bindTabEvents() {
        const tabsContainer = this.modalBody?.querySelector(".modal-tabs");
        if (!tabsContainer)
            return;
        tabsContainer.addEventListener("click", (e) => {
            const btn = e.target.closest(".modal-tabs__item");
            if (!btn)
                return;
            const tabKey = btn.getAttribute("data-tab");
            if (!tabKey)
                return;
            // Update active tab button
            tabsContainer.querySelectorAll(".modal-tabs__item").forEach((t) => {
                t.classList.toggle("modal-tabs__item--active", t === btn);
            });
            // Show/hide panels
            this.modalBody?.querySelectorAll(".tab-panel").forEach((p) => {
                const panelKey = p.getAttribute("data-panel");
                p.classList.toggle("tab-panel--active", panelKey === tabKey);
            });
            // Lazy load data for tabs
            if (tabKey === "variants" && !this.variantsLoaded) {
                this.loadVariantsTab();
            }
            if (tabKey === "gifts" && !this.giftsLoaded) {
                this.loadGiftsTab();
            }
        });
    }
    // ------------------------------------------
    // Form submission
    // ------------------------------------------
    async handleSave() {
        const form = document.getElementById("product-modal-form");
        if (!form)
            return;
        // HTML5 validation
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        const data = this.collectFormData(form);
        const saveBtn = document.getElementById("product-modal-save");
        try {
            saveBtn?.classList.add("loading");
            if (this.editingProductId) {
                await AdminService.updateProduct(this.editingProductId, data);
            }
            else {
                await AdminService.createProduct(data);
            }
            this.closeModal();
            await this.loadProducts();
            this.showToast("Lưu sản phẩm thành công!", "success");
        }
        catch (err) {
            console.error("[ProductsController] Save error:", err);
            this.showToast("Lỗi khi lưu sản phẩm.", "error");
        }
        finally {
            saveBtn?.classList.remove("loading");
        }
    }
    collectFormData(form) {
        const val = (id) => form.querySelector(`#${id}`)?.value.trim() ||
            "";
        const checked = (id) => form.querySelector(`#${id}`)?.checked ??
            false;
        const num = (id) => {
            const v = val(id);
            return v ? Number(v) : undefined;
        };
        const data = {
            name: val("pm-name"),
            price: Number(val("pm-price")) || 0,
            is_active: checked("pm-is_active"),
            is_featured: checked("pm-is_featured"),
            is_new: checked("pm-is_new"),
        };
        // Slug — include if user provided a custom value
        const slug = val("pm-slug");
        if (slug)
            data.slug = slug;
        // Optional fields — only include if populated
        const sku = val("pm-sku");
        if (sku)
            data.sku = sku;
        const origPrice = num("pm-original_price");
        if (origPrice)
            data.original_price = origPrice;
        const weight = num("pm-weight_grams");
        if (weight)
            data.weight_grams = weight;
        const desc = val("pm-description");
        if (desc)
            data.description = desc;
        const shortDesc = val("pm-short_description");
        if (shortDesc)
            data.short_description = shortDesc;
        const metaTitle = val("pm-meta_title");
        if (metaTitle)
            data.meta_title = metaTitle;
        const metaDesc = val("pm-meta_description");
        if (metaDesc)
            data.meta_description = metaDesc;
        const catId = val("pm-category_id");
        if (catId)
            data.category_id = catId;
        const brandId = val("pm-brand_id");
        if (brandId)
            data.brand_id = brandId;
        return data;
    }
    // ------------------------------------------
    // Tab 2: Image management
    // ------------------------------------------
    bindImageEvents() {
        const container = document.getElementById("pm-images-container");
        if (!container)
            return;
        container.addEventListener("click", (e) => {
            const target = e.target;
            // Set Primary
            const primaryBtn = target.closest(".pm-btn-set-primary");
            if (primaryBtn) {
                const id = primaryBtn.getAttribute("data-image-id");
                if (id)
                    this.handleSetPrimary(id);
                return;
            }
            // Save image (alt_text, display_order)
            const saveBtn = target.closest(".pm-btn-save-image");
            if (saveBtn) {
                const id = saveBtn.getAttribute("data-image-id");
                if (id)
                    this.handleSaveImage(id);
                return;
            }
            // Delete image
            const deleteBtn = target.closest(".pm-btn-delete-image");
            if (deleteBtn) {
                const id = deleteBtn.getAttribute("data-image-id");
                if (id)
                    this.handleDeleteImage(id);
                return;
            }
        });
        // Add image button
        document
            .getElementById("pm-btn-add-image")
            ?.addEventListener("click", () => this.handleAddImage());
    }
    async handleSetPrimary(imageId) {
        try {
            await AdminService.updateProductImage(imageId, { is_primary: true });
            await this.refreshImagesTab();
            this.showToast("Đã đặt ảnh chính.", "success");
        }
        catch (err) {
            console.error("[ProductsController] Set primary error:", err);
            this.showToast("Không thể đặt ảnh chính.", "error");
        }
    }
    async handleSaveImage(imageId) {
        const altInput = document.querySelector(`.pm-img-alt[data-image-id="${imageId}"]`);
        const orderInput = document.querySelector(`.pm-img-order[data-image-id="${imageId}"]`);
        try {
            await AdminService.updateProductImage(imageId, {
                alt_text: altInput?.value.trim() || "",
                display_order: parseInt(orderInput?.value || "0"),
            });
            await this.refreshImagesTab();
            this.showToast("Đã cập nhật ảnh.", "success");
        }
        catch (err) {
            console.error("[ProductsController] Save image error:", err);
            this.showToast("Không thể cập nhật ảnh.", "error");
        }
    }
    async handleAddImage() {
        if (!this.editingProductId)
            return;
        const urlInput = document.getElementById("pm-new-image-url");
        const altInput = document.getElementById("pm-new-image-alt");
        const orderInput = document.getElementById("pm-new-image-order");
        const primaryInput = document.getElementById("pm-new-image-primary");
        const url = urlInput?.value.trim();
        if (!url) {
            this.showToast("Vui lòng nhập URL ảnh.", "error");
            return;
        }
        try {
            await AdminService.addProductImage(this.editingProductId, {
                image_url: url,
                alt_text: altInput?.value.trim() || undefined,
                display_order: parseInt(orderInput?.value || "0"),
                is_primary: primaryInput?.checked || false,
            });
            // Clear inputs
            if (urlInput)
                urlInput.value = "";
            if (altInput)
                altInput.value = "";
            if (orderInput)
                orderInput.value = "0";
            if (primaryInput)
                primaryInput.checked = false;
            await this.refreshImagesTab();
            this.showToast("Đã thêm ảnh.", "success");
        }
        catch (err) {
            console.error("[ProductsController] Add image error:", err);
            this.showToast("Không thể thêm ảnh.", "error");
        }
    }
    async handleDeleteImage(imageId) {
        if (!confirm("Xóa ảnh này?"))
            return;
        try {
            await AdminService.deleteProductImage(imageId);
            await this.refreshImagesTab();
            this.showToast("Đã xóa ảnh.", "success");
        }
        catch (err) {
            console.error("[ProductsController] Delete image error:", err);
            this.showToast("Không thể xóa ảnh.", "error");
        }
    }
    async refreshImagesTab() {
        if (!this.editingProductId)
            return;
        const images = await AdminService.getProductImages(this.editingProductId);
        const container = document.getElementById("pm-images-container");
        if (container) {
            container.innerHTML = renderProductImagesTab(images);
            // Re-bind add image button since it was re-rendered
            document
                .getElementById("pm-btn-add-image")
                ?.addEventListener("click", () => this.handleAddImage());
        }
    }
    // ------------------------------------------
    // Tab 3: Variant management
    // ------------------------------------------
    async loadVariantsTab() {
        if (!this.editingProductId)
            return;
        try {
            const variants = await AdminService.getProductVariants(this.editingProductId);
            const container = document.getElementById("pm-variants-container");
            if (container) {
                container.innerHTML = renderProductVariantsTab(variants);
                this.bindVariantEvents();
            }
            this.variantsLoaded = true;
        }
        catch (err) {
            console.error("[ProductsController] Load variants error:", err);
        }
    }
    bindVariantEvents() {
        const container = document.getElementById("pm-variants-container");
        if (!container)
            return;
        // Table row actions (edit/delete)
        container.addEventListener("click", (e) => {
            const target = e.target;
            const editBtn = target.closest(".pm-btn-edit-variant");
            if (editBtn) {
                const id = editBtn.getAttribute("data-variant-id");
                if (id)
                    this.handleEditVariant(id);
                return;
            }
            const deleteBtn = target.closest(".pm-btn-delete-variant");
            if (deleteBtn) {
                const id = deleteBtn.getAttribute("data-variant-id");
                if (id)
                    this.handleDeleteVariant(id);
                return;
            }
        });
        // Save variant button
        document
            .getElementById("pm-btn-save-variant")
            ?.addEventListener("click", () => this.handleSaveVariant());
        // Cancel edit
        document
            .getElementById("pm-btn-cancel-variant")
            ?.addEventListener("click", () => this.resetVariantForm());
    }
    async handleSaveVariant() {
        if (!this.editingProductId)
            return;
        const getVal = (id) => document.getElementById(id)?.value.trim() ||
            "";
        const data = {
            stock_quantity: parseInt(getVal("pm-v-stock")) || 0,
            is_active: document.getElementById("pm-v-active")
                ?.checked ?? true,
        };
        const sku = getVal("pm-v-sku");
        if (sku)
            data.sku = sku;
        const color = getVal("pm-v-color");
        if (color)
            data.color = color;
        const size = getVal("pm-v-size");
        if (size)
            data.size = size;
        const capacity = getVal("pm-v-capacity");
        if (capacity)
            data.capacity = capacity;
        const price = getVal("pm-v-price");
        if (price)
            data.price_override = Number(price);
        const editingId = document.getElementById("pm-v-editing-id")?.value;
        try {
            if (editingId) {
                await AdminService.updateProductVariant(editingId, data);
                this.showToast("Đã cập nhật biến thể.", "success");
            }
            else {
                await AdminService.createProductVariant(this.editingProductId, data);
                this.showToast("Đã thêm biến thể.", "success");
            }
            this.variantsLoaded = false;
            await this.loadVariantsTab();
        }
        catch (err) {
            console.error("[ProductsController] Save variant error:", err);
            this.showToast("Lỗi khi lưu biến thể.", "error");
        }
    }
    handleEditVariant(variantId) {
        // Find the row and populate the form
        const row = document.querySelector(`tr[data-variant-id="${variantId}"]`);
        if (!row)
            return;
        const cells = row.querySelectorAll("td");
        const setVal = (id, v) => {
            const el = document.getElementById(id);
            if (el)
                el.value = v === "—" ? "" : v;
        };
        setVal("pm-v-sku", cells[0]?.textContent || "");
        setVal("pm-v-color", cells[1]?.textContent || "");
        setVal("pm-v-size", cells[2]?.textContent || "");
        setVal("pm-v-capacity", cells[3]?.textContent || "");
        // Price — strip formatting
        const priceText = cells[4]?.textContent || "";
        setVal("pm-v-price", priceText === "—" ? "" : priceText.replace(/[^\d]/g, ""));
        setVal("pm-v-stock", cells[5]?.textContent || "0");
        // is_active
        const activeBadge = cells[6]?.querySelector(".badge--success");
        const activeCheck = document.getElementById("pm-v-active");
        if (activeCheck)
            activeCheck.checked = !!activeBadge;
        // Store editing ID
        const hiddenId = document.getElementById("pm-v-editing-id");
        if (hiddenId)
            hiddenId.value = variantId;
        // Update form title and show cancel button
        const title = document.getElementById("pm-variant-form-title");
        if (title)
            title.textContent = "Sửa biến thể";
        const cancelBtn = document.getElementById("pm-btn-cancel-variant");
        if (cancelBtn)
            cancelBtn.style.display = "inline-block";
    }
    resetVariantForm() {
        const ids = [
            "pm-v-sku",
            "pm-v-color",
            "pm-v-size",
            "pm-v-capacity",
            "pm-v-price",
        ];
        ids.forEach((id) => {
            const el = document.getElementById(id);
            if (el)
                el.value = "";
        });
        const stock = document.getElementById("pm-v-stock");
        if (stock)
            stock.value = "0";
        const active = document.getElementById("pm-v-active");
        if (active)
            active.checked = true;
        const hiddenId = document.getElementById("pm-v-editing-id");
        if (hiddenId)
            hiddenId.value = "";
        const title = document.getElementById("pm-variant-form-title");
        if (title)
            title.textContent = "Thêm biến thể";
        const cancelBtn = document.getElementById("pm-btn-cancel-variant");
        if (cancelBtn)
            cancelBtn.style.display = "none";
    }
    async handleDeleteVariant(variantId) {
        if (!confirm("Xóa biến thể này?"))
            return;
        try {
            await AdminService.deleteProductVariant(variantId);
            this.showToast("Đã xóa biến thể.", "success");
            this.variantsLoaded = false;
            await this.loadVariantsTab();
        }
        catch (err) {
            console.error("[ProductsController] Delete variant error:", err);
            this.showToast("Không thể xóa biến thể.", "error");
        }
    }
    // ------------------------------------------
    // Tab 4: Gift management
    // ------------------------------------------
    async loadGiftsTab() {
        if (!this.editingProductId)
            return;
        try {
            const [productGifts, allGifts] = await Promise.all([
                AdminService.getProductGifts(this.editingProductId),
                this.allGiftsCache.length > 0
                    ? Promise.resolve(this.allGiftsCache)
                    : AdminService.getAllGifts(),
            ]);
            this.allGiftsCache = allGifts;
            const container = document.getElementById("pm-gifts-container");
            if (container) {
                container.innerHTML = renderProductGiftsTab(productGifts, allGifts);
                this.bindGiftEvents();
            }
            this.giftsLoaded = true;
        }
        catch (err) {
            console.error("[ProductsController] Load gifts error:", err);
            const container = document.getElementById("pm-gifts-container");
            if (container) {
                container.innerHTML =
                    '<p class="text-muted text-xs">Lỗi khi tải quà tặng.</p>';
            }
        }
    }
    bindGiftEvents() {
        // Add gift
        document
            .getElementById("pm-btn-add-gift")
            ?.addEventListener("click", () => this.handleAddGift());
        // Remove gift (delegation)
        document.getElementById("pm-gift-list")?.addEventListener("click", (e) => {
            const btn = e.target.closest(".pm-btn-remove-gift");
            if (btn) {
                const giftId = btn.getAttribute("data-gift-id");
                if (giftId)
                    this.handleRemoveGift(giftId);
            }
        });
    }
    async handleAddGift() {
        if (!this.editingProductId)
            return;
        const select = document.getElementById("pm-gift-select");
        const giftId = select?.value;
        if (!giftId) {
            this.showToast("Vui lòng chọn quà tặng.", "error");
            return;
        }
        try {
            await AdminService.addProductGift(this.editingProductId, giftId);
            this.showToast("Đã thêm quà tặng.", "success");
            this.giftsLoaded = false;
            await this.loadGiftsTab();
        }
        catch (err) {
            console.error("[ProductsController] Add gift error:", err);
            this.showToast("Không thể thêm quà tặng.", "error");
        }
    }
    async handleRemoveGift(giftId) {
        if (!this.editingProductId)
            return;
        if (!confirm("Gỡ quà tặng này?"))
            return;
        try {
            await AdminService.removeProductGift(this.editingProductId, giftId);
            this.showToast("Đã gỡ quà tặng.", "success");
            this.giftsLoaded = false;
            await this.loadGiftsTab();
        }
        catch (err) {
            console.error("[ProductsController] Remove gift error:", err);
            this.showToast("Không thể gỡ quà tặng.", "error");
        }
    }
    // ------------------------------------------
    // Table actions
    // ------------------------------------------
    async toggleStatus(productId) {
        try {
            const row = document.querySelector(`tr[data-product-id="${productId}"]`);
            const isActive = row
                ?.querySelector(".status-badge")
                ?.classList.contains("status-badge--active");
            await AdminService.toggleProductStatus(productId, !isActive);
            await this.loadProducts();
        }
        catch (err) {
            console.error("[ProductsController] Toggle error:", err);
            alert("Có lỗi khi cập nhật trạng thái.");
        }
    }
    async deleteProduct(productId) {
        if (!confirm("Bạn có chắc muốn xóa sản phẩm này?"))
            return;
        try {
            await AdminService.deleteProduct(productId);
            await this.loadProducts();
            this.showToast("Đã xóa sản phẩm.", "success");
        }
        catch (err) {
            console.error("[ProductsController] Delete error:", err);
            alert("Có lỗi khi xóa sản phẩm.");
        }
    }
    // ------------------------------------------
    // Toast notification
    // ------------------------------------------
    showToast(message, type = "success") {
        const toast = document.createElement("div");
        toast.className = `toast toast--${type}`;
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }
}
export const adminProductsController = new AdminProductsController();
export default AdminProductsController;
//# sourceMappingURL=ProductsController_fixed.js.map