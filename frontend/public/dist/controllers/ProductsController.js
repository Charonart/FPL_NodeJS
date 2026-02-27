/**
 * Products Controller - Logic cho trang Products
 */
import { ProductService } from "../api/ProductService.js";
import { CategoryService } from "../api/CategoryService.js";
import { BrandService } from "../api/BrandService.js";
import { renderProductGrid } from "../views/ProductCardView.js";
class ProductsController {
    constructor() {
        this.gridContainer = null;
        this.paginationContainer = null;
        this.categoryFiltersContainer = null;
        this.brandFiltersContainer = null;
        this.activeFiltersContainer = null;
        this.productCountLabel = null;
        this.sortSelect = null;
        this.currentParams = {
            page: 1,
            limit: 12,
        };
        this.totalPages = 1;
    }
    /**
     * Initialize products page
     */
    async init() {
        console.log("[ProductsController] Initializing...");
        // Get containers
        this.gridContainer = document.getElementById("products-grid");
        this.paginationContainer = document.getElementById("pagination");
        this.categoryFiltersContainer = document.getElementById("category-filters");
        this.brandFiltersContainer = document.getElementById("brand-filters");
        this.activeFiltersContainer = document.getElementById("active-filters");
        this.productCountLabel = document.getElementById("product-count");
        this.sortSelect = document.getElementById("sort-select");
        // Parse URL params
        this.parseUrlParams();
        // Load filters (Categories, Brands)
        await Promise.all([this.loadCategories(), this.loadBrands()]);
        // Load initial products
        await this.loadProducts();
        // Setup events
        this.setupEventListeners();
        console.log("[ProductsController] Initialized successfully");
    }
    /**
     * Parse URL parameters to set initial state
     */
    parseUrlParams() {
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.has("page"))
            this.currentParams.page = parseInt(urlParams.get("page") || "1");
        if (urlParams.has("q"))
            this.currentParams.q = urlParams.get("q") || "";
        // Support both ID and Slug, but prefer Slug for public URL
        if (urlParams.has("category"))
            this.currentParams.category = urlParams.get("category") || undefined;
        if (urlParams.has("brand"))
            this.currentParams.brand = urlParams.get("brand") || undefined;
        if (urlParams.has("sort"))
            this.currentParams.sort = (urlParams.get("sort") ||
                undefined);
        if (urlParams.has("featured"))
            this.currentParams.featured = urlParams.get("featured") === "true";
        if (urlParams.has("min_price"))
            this.currentParams.min_price = parseInt(urlParams.get("min_price") || "0");
        if (urlParams.has("max_price"))
            this.currentParams.max_price = parseInt(urlParams.get("max_price") || "0");
        // Sync sort select
        if (this.sortSelect && this.currentParams.sort) {
            this.sortSelect.value = this.currentParams.sort;
        }
    }
    /**
     * Load Categories for sidebar
     */
    async loadCategories() {
        try {
            const categories = await CategoryService.getAll();
            if (this.categoryFiltersContainer) {
                this.categoryFiltersContainer.innerHTML = categories
                    .map((cat) => `
          <label class="checkbox-label">
            <input type="checkbox" value="${cat.slug}" 
                   ${this.currentParams.category === cat.slug ? "checked" : ""}
                   data-type="category" data-name="${cat.name}">
            <span>${cat.name}</span>
          </label>
        `)
                    .join("");
            }
        }
        catch (error) {
            console.error("[ProductsController] Error loading categories:", error);
        }
    }
    /**
     * Load Brands for sidebar
     */
    async loadBrands() {
        try {
            const brands = await BrandService.getAll();
            if (this.brandFiltersContainer) {
                this.brandFiltersContainer.innerHTML = brands
                    .map((brand) => `
          <label class="checkbox-label">
            <input type="checkbox" value="${brand.slug}" 
                   ${this.currentParams.brand === brand.slug ? "checked" : ""}
                   data-type="brand" data-name="${brand.name}">
            <span>${brand.name}</span>
          </label>
        `)
                    .join("");
            }
        }
        catch (error) {
            console.error("[ProductsController] Error loading brands:", error);
        }
    }
    /**
     * Load Products based on currentParams
     */
    async loadProducts() {
        if (!this.gridContainer)
            return;
        // Show skeleton/loading
        this.gridContainer.innerHTML =
            '<div class="text-center py-10 w-100">Đang tải sản phẩm...</div>';
        try {
            const result = await ProductService.getAll(this.currentParams);
            const { products, pagination } = result;
            // Render Grid
            this.gridContainer.innerHTML = renderProductGrid(products, 4);
            // Update Count
            if (this.productCountLabel) {
                this.productCountLabel.textContent = `Hiển thị ${products.length} trên ${pagination.total} sản phẩm`;
            }
            // Render Pagination
            this.totalPages = pagination.totalPages;
            this.renderPagination(pagination.page, this.totalPages);
            // Render Active Filters
            this.renderActiveFilters();
            // Update URL without reload
            this.updateUrl();
        }
        catch (error) {
            console.error("[ProductsController] Error loading products:", error);
            this.gridContainer.innerHTML =
                '<div class="empty-state">Không thể tải danh sách sản phẩm.</div>';
        }
    }
    /**
     * Render Pagination
     */
    renderPagination(currentPage, totalPages) {
        if (!this.paginationContainer)
            return;
        if (totalPages <= 1) {
            this.paginationContainer.innerHTML = "";
            return;
        }
        let html = "";
        // Prev
        html += `<button class="btn btn-secondary btn-small" ${currentPage === 1 ? "disabled" : ""} data-page="${currentPage - 1}">Previous</button>`;
        // Pages
        for (let i = 1; i <= totalPages; i++) {
            if (i === 1 ||
                i === totalPages ||
                (i >= currentPage - 1 && i <= currentPage + 1)) {
                html += `<button class="btn btn-small ${i === currentPage ? "btn-primary" : "btn-secondary"}" data-page="${i}">${i}</button>`;
            }
            else if (i === currentPage - 2 || i === currentPage + 2) {
                html += `<span class="pagination-dots">...</span>`;
            }
        }
        // Next
        html += `<button class="btn btn-secondary btn-small" ${currentPage === totalPages ? "disabled" : ""} data-page="${currentPage + 1}">Next</button>`;
        this.paginationContainer.innerHTML = `<div class="pagination flex justify-center gap-2 mt-8">${html}</div>`;
    }
    /**
     * Render Active Filters tags
     */
    renderActiveFilters() {
        if (!this.activeFiltersContainer)
            return;
        const filters = [];
        if (this.currentParams.q)
            filters.push({ label: `Tìm kiếm: "${this.currentParams.q}"`, key: "q" });
        if (this.currentParams.featured)
            filters.push({ label: "Sản phẩm nổi bật", key: "featured" });
        if (this.currentParams.category)
            filters.push({
                label: `Danh mục: ${this.currentParams.category}`,
                key: "category",
            });
        if (this.currentParams.brand)
            filters.push({
                label: `Thương hiệu: ${this.currentParams.brand}`,
                key: "brand",
            });
        this.activeFiltersContainer.innerHTML = filters
            .map((f) => `
      <div class="filter-tag">
        ${f.label}
        <span class="filter-remove" data-remove="${f.key}">×</span>
      </div>
    `)
            .join("");
    }
    /**
     * Update URL history
     */
    updateUrl() {
        const url = new URL(window.location.href);
        url.search = ""; // Clear old
        // Clean params and add
        Object.entries(this.currentParams).forEach(([key, value]) => {
            if (value !== undefined &&
                value !== null &&
                value !== "" &&
                value !== false) {
                url.searchParams.append(key, String(value));
            }
        });
        window.history.pushState({}, "", url);
    }
    /**
     * Setup Event Listeners
     */
    setupEventListeners() {
        // Sort change
        this.sortSelect?.addEventListener("change", () => {
            this.currentParams.sort = (this.sortSelect?.value ||
                undefined);
            this.currentParams.page = 1;
            this.loadProducts();
        });
        // Pagination Click
        this.paginationContainer?.addEventListener("click", (e) => {
            const target = e.target;
            const btn = target.closest("button[data-page]");
            if (btn && !btn.hasAttribute("disabled")) {
                const page = parseInt(btn.getAttribute("data-page") || "1");
                this.currentParams.page = page;
                this.loadProducts();
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        });
        // Filter Checkboxes (Delegation)
        this.categoryFiltersContainer?.addEventListener("change", (e) => {
            const target = e.target;
            if (target.type === "checkbox") {
                if (target.checked) {
                    const checkboxes = this.categoryFiltersContainer?.querySelectorAll('input[type="checkbox"]');
                    checkboxes?.forEach((cb) => {
                        const input = cb;
                        if (input !== target)
                            input.checked = false;
                    });
                    this.currentParams.category = target.value;
                }
                else {
                    this.currentParams.category = undefined;
                }
                this.currentParams.page = 1;
                this.loadProducts();
            }
        });
        this.brandFiltersContainer?.addEventListener("change", (e) => {
            const target = e.target;
            if (target.type === "checkbox") {
                if (target.checked) {
                    const checkboxes = this.brandFiltersContainer?.querySelectorAll('input[type="checkbox"]');
                    checkboxes?.forEach((cb) => {
                        const input = cb;
                        if (input !== target)
                            input.checked = false;
                    });
                    this.currentParams.brand = target.value;
                }
                else {
                    this.currentParams.brand = undefined;
                }
                this.currentParams.page = 1;
                this.loadProducts();
            }
        });
        // Price Filter
        document.getElementById("apply-price")?.addEventListener("click", () => {
            const minFn = document.getElementById("min-price");
            const maxFn = document.getElementById("max-price");
            const min = parseInt(minFn.value);
            const max = parseInt(maxFn.value);
            if (!isNaN(min))
                this.currentParams.min_price = min;
            else
                delete this.currentParams.min_price;
            if (!isNaN(max))
                this.currentParams.max_price = max;
            else
                delete this.currentParams.max_price;
            this.currentParams.page = 1;
            this.loadProducts();
        });
        // Clear filters
        this.activeFiltersContainer?.addEventListener("click", (e) => {
            const target = e.target;
            if (target.classList.contains("filter-remove")) {
                const key = target.getAttribute("data-remove");
                if (key === "q")
                    this.currentParams.q = undefined;
                if (key === "featured")
                    this.currentParams.featured = undefined;
                if (key === "category")
                    this.currentParams.category = undefined;
                if (key === "brand")
                    this.currentParams.brand = undefined;
                this.currentParams.page = 1;
                this.loadProducts();
            }
        });
    }
}
export const productsController = new ProductsController();
export default ProductsController;
//# sourceMappingURL=ProductsController.js.map