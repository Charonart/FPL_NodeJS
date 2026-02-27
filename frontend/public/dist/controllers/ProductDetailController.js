/**
 * Product Detail Controller — Logic for Product Detail Page
 */
import { ProductService } from "../api/ProductService.js";
import { renderProductDetail, renderRelatedProducts, } from "../views/ProductDetailView.js";
class ProductDetailController {
    constructor() {
        this.product = null;
        this.quantity = 1;
    }
    /**
     * Initialize product detail page
     */
    async init() {
        console.log("[ProductDetailController] Initializing...");
        const slug = new URLSearchParams(window.location.search).get("slug");
        if (!slug) {
            this.renderError("Không tìm thấy sản phẩm.");
            return;
        }
        try {
            // Load product data
            this.product = await ProductService.getBySlug(slug);
            // Render product detail
            const container = document.getElementById("product-detail-container");
            if (container) {
                container.innerHTML = renderProductDetail(this.product);
            }
            // Update page title
            document.title = `${this.product.name} | BRUTÁL`;
            // Setup interactions
            this.setupGallery();
            this.setupQuantity();
            this.setupTabs();
            this.setupVariants();
            // Load related products
            await this.loadRelatedProducts();
            console.log("[ProductDetailController] Initialized successfully");
        }
        catch (error) {
            console.error("[ProductDetailController] Error:", error);
            this.renderError("Lỗi tải thông tin sản phẩm. Vui lòng thử lại.");
        }
    }
    /**
     * Render error state
     */
    renderError(message) {
        const container = document.getElementById("product-detail-container");
        if (container) {
            container.innerHTML = `
        <div class="empty-state" style="padding: var(--space-10) 0; text-align: center;">
          <h2 class="text-xl font-bold mb-4">${message}</h2>
          <a href="/products.html" class="btn btn-primary">QUAY LẠI SẢN PHẨM</a>
        </div>
      `;
        }
    }
    /**
     * Setup image gallery interaction
     */
    setupGallery() {
        const thumbs = document.querySelectorAll(".pd-gallery__thumb");
        const mainImage = document.getElementById("pd-main-image");
        if (!mainImage || thumbs.length === 0)
            return;
        thumbs.forEach((thumb) => {
            thumb.addEventListener("click", () => {
                const imageUrl = thumb.getAttribute("data-image-url");
                if (imageUrl) {
                    mainImage.src = imageUrl;
                    // Update active state
                    thumbs.forEach((t) => t.classList.remove("active"));
                    thumb.classList.add("active");
                }
            });
        });
    }
    /**
     * Setup quantity controls
     */
    setupQuantity() {
        const input = document.getElementById("qty-input");
        const decreaseBtn = document.getElementById("qty-decrease");
        const increaseBtn = document.getElementById("qty-increase");
        if (!input)
            return;
        decreaseBtn?.addEventListener("click", () => {
            if (this.quantity > 1) {
                this.quantity--;
                input.value = String(this.quantity);
            }
        });
        increaseBtn?.addEventListener("click", () => {
            this.quantity++;
            input.value = String(this.quantity);
        });
        input.addEventListener("change", () => {
            const val = parseInt(input.value);
            this.quantity = val > 0 ? val : 1;
            input.value = String(this.quantity);
        });
    }
    /**
     * Setup description/specs tabs
     */
    setupTabs() {
        const tabBtns = document.querySelectorAll(".pd-tabs__btn");
        const panels = document.querySelectorAll(".pd-tabs__panel");
        tabBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                const tab = btn.getAttribute("data-tab");
                // Update buttons
                tabBtns.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                // Update panels
                panels.forEach((p) => {
                    p.classList.toggle("active", p.getAttribute("data-panel") === tab);
                });
            });
        });
    }
    /**
     * Setup variant selection
     */
    setupVariants() {
        const variantBtns = document.querySelectorAll(".pd-variant-btn");
        variantBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                const type = btn.getAttribute("data-variant-type");
                // Deactivate siblings of same type
                document
                    .querySelectorAll(`.pd-variant-btn[data-variant-type="${type}"]`)
                    .forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
            });
        });
    }
    /**
     * Load related products
     */
    async loadRelatedProducts() {
        if (!this.product)
            return;
        const container = document.getElementById("related-products");
        if (!container)
            return;
        try {
            const categoryId = this.product.category_id;
            if (categoryId) {
                const { products } = await ProductService.getByCategory(categoryId, {
                    limit: 4,
                });
                // Filter out current product
                const related = products.filter((p) => p.id !== this.product.id);
                container.innerHTML = renderRelatedProducts(related.slice(0, 4));
            }
        }
        catch (error) {
            console.error("[ProductDetailController] Related products error:", error);
        }
    }
}
export const productDetailController = new ProductDetailController();
//# sourceMappingURL=ProductDetailController.js.map