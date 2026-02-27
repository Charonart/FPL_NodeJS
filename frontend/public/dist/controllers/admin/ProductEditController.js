/**
 * Product Edit Controller - Logic cho Add/Edit Product
 */
import { AdminService } from "../../api/AdminService.js";
import { CategoryService } from "../../api/CategoryService.js";
import { BrandService } from "../../api/BrandService.js";
import { renderAdminSidebar } from "../../views/admin/DashboardView.js";
class ProductEditController {
    constructor() {
        this.form = null;
        this.productId = null;
        this.isEditMode = false;
    }
    /**
     * Initialize product edit page
     */
    async init() {
        console.log("[ProductEditController] Initializing...");
        // Render sidebar
        const sidebarContainer = document.getElementById("admin-sidebar");
        if (sidebarContainer) {
            sidebarContainer.innerHTML = renderAdminSidebar("products");
        }
        // Get form
        this.form = document.getElementById("product-form");
        // Check if edit mode
        const urlParams = new URLSearchParams(window.location.search);
        this.productId = urlParams.get("id");
        this.isEditMode = !!this.productId;
        // Update page title
        const pageTitle = document.getElementById("page-title");
        if (pageTitle) {
            pageTitle.textContent = this.isEditMode
                ? "Sửa sản phẩm"
                : "Thêm sản phẩm mới";
        }
        // Load dropdowns
        await this.loadDropdowns();
        // Load product data if edit mode
        if (this.isEditMode && this.productId) {
            await this.loadProduct(this.productId);
        }
        // Load images if edit mode
        if (this.isEditMode && this.productId) {
            await this.loadImages(this.productId);
        }
        // Setup form submit
        this.setupEventListeners();
        console.log("[ProductEditController] Initialized successfully");
    }
    /**
     * Load product images
     */
    async loadImages(productId) {
        try {
            const images = await AdminService.getProductImages(productId);
            this.renderImages(images);
        }
        catch (error) {
            console.error("[ProductEditController] Error loading images:", error);
        }
    }
    /**
     * Render images list
     */
    renderImages(images) {
        const container = document.getElementById("image-list");
        if (!container)
            return;
        if (images.length === 0) {
            container.innerHTML = '<p class="text-sm text-muted">Chưa có ảnh nào</p>';
            return;
        }
        container.innerHTML = images
            .map((img) => `
      <div class="image-item" style="display: flex; align-items: center; gap: var(--space-2); margin-bottom: var(--space-2); padding: var(--space-2); border: 1px solid var(--border-color); border-radius: var(--radius-sm);">
        <img src="${img.image_url}" alt="Product" style="width: 40px; height: 40px; object-fit: cover; border-radius: var(--radius-sm);">
        <div style="flex: 1; overflow: hidden;">
          <div class="text-sm text-truncate">${img.image_url}</div>
          ${img.is_primary ? '<span class="badge badge-primary text-xs">Ảnh chính</span>' : ""}
        </div>
        <button type="button" class="btn-icon text-danger" data-action="delete-image" data-id="${img.id}">×</button>
      </div>
    `)
            .join("");
    }
    /**
     * Add new image
     */
    async handleAddImage() {
        const input = document.getElementById("new_image_url");
        const url = input?.value.trim();
        if (!url || !this.productId)
            return;
        try {
            await AdminService.addProductImage(this.productId, {
                image_url: url,
                is_primary: false,
            });
            input.value = "";
            await this.loadImages(this.productId);
        }
        catch (error) {
            console.error("[ProductEditController] Error adding image:", error);
            alert("Không thể thêm ảnh. Vui lòng kiểm tra URL.");
        }
    }
    /**
     * Delete image
     */
    async handleDeleteImage(imageId) {
        if (!confirm("Bạn có chắc muốn xóa ảnh này?"))
            return;
        try {
            await AdminService.deleteProductImage(imageId);
            if (this.productId) {
                await this.loadImages(this.productId);
            }
        }
        catch (error) {
            console.error("[ProductEditController] Error deleting image:", error);
            alert("Không thể xóa ảnh.");
        }
    }
    /**
     * Load category and brand dropdowns
     */
    async loadDropdowns() {
        try {
            const [categories, brands] = await Promise.all([
                CategoryService.getAll(),
                BrandService.getAll(),
            ]);
            const categorySelect = document.getElementById("category_id");
            if (categorySelect) {
                categories.forEach((cat) => {
                    const option = document.createElement("option");
                    option.value = cat.id;
                    option.textContent = cat.name;
                    categorySelect.appendChild(option);
                });
            }
            const brandSelect = document.getElementById("brand_id");
            if (brandSelect) {
                brands.forEach((brand) => {
                    const option = document.createElement("option");
                    option.value = brand.id;
                    option.textContent = brand.name;
                    brandSelect.appendChild(option);
                });
            }
        }
        catch (error) {
            console.error("[ProductEditController] Error loading dropdowns:", error);
        }
    }
    /**
     * Load product data for editing
     */
    async loadProduct(id) {
        try {
            const product = await AdminService.getProduct(id);
            this.populateForm(product);
        }
        catch (error) {
            console.error("[ProductEditController] Error loading product:", error);
            alert("Không thể tải thông tin sản phẩm.");
        }
    }
    /**
     * Populate form with product data
     */
    populateForm(product) {
        const fields = [
            "name",
            "short_description",
            "description",
            "price",
            "original_price",
            "sku",
            "weight_grams",
            "meta_title",
            "meta_description",
        ];
        fields.forEach((field) => {
            const input = document.getElementById(field);
            if (input && product[field] !== undefined && product[field] !== null) {
                input.value = String(product[field]);
            }
        });
        // Category & Brand
        const categorySelect = document.getElementById("category_id");
        if (categorySelect && product.category) {
            // Find and select the category
            for (let i = 0; i < categorySelect.options.length; i++) {
                if (categorySelect.options[i].textContent === product.category.name) {
                    categorySelect.selectedIndex = i;
                    break;
                }
            }
        }
        const brandSelect = document.getElementById("brand_id");
        if (brandSelect && product.brand) {
            for (let i = 0; i < brandSelect.options.length; i++) {
                if (brandSelect.options[i].textContent === product.brand.name) {
                    brandSelect.selectedIndex = i;
                    break;
                }
            }
        }
        // Checkboxes
        const checkboxFields = ["is_active", "is_featured", "is_new"];
        checkboxFields.forEach((field) => {
            const checkbox = document.getElementById(field);
            if (checkbox) {
                checkbox.checked = !!product[field];
            }
        });
    }
    /**
     * Setup event listeners
     */
    setupEventListeners() {
        if (!this.form)
            return;
        this.form.addEventListener("submit", async (e) => {
            e.preventDefault();
            await this.handleSubmit();
        });
        // Logout button
        const logoutBtn = document.getElementById("logout-btn");
        if (logoutBtn) {
            logoutBtn.addEventListener("click", (e) => {
                e.preventDefault();
                localStorage.removeItem("auth_token");
                window.location.href = "/auth.html";
            });
        }
        // Add Image Button
        const addImageBtn = document.getElementById("btn-add-image");
        if (addImageBtn) {
            addImageBtn.addEventListener("click", () => this.handleAddImage());
        }
        // Delete Image Buttons (Delegation)
        const imageList = document.getElementById("image-list");
        if (imageList) {
            imageList.addEventListener("click", (e) => {
                const target = e.target;
                if (target.getAttribute("data-action") === "delete-image") {
                    const id = target.getAttribute("data-id");
                    if (id)
                        this.handleDeleteImage(id);
                }
            });
        }
    }
    /**
     * Handle form submit
     */
    async handleSubmit() {
        const submitBtn = document.getElementById("submit-btn");
        if (submitBtn)
            submitBtn.classList.add("loading");
        try {
            const formData = new FormData(this.form);
            // Construc basic data object
            const baseData = {
                name: formData.get("name"),
                description: formData.get("description") || undefined,
                short_description: formData.get("short_description") || undefined,
                price: parseFloat(formData.get("price")),
                original_price: formData.get("original_price")
                    ? parseFloat(formData.get("original_price"))
                    : undefined,
                sku: formData.get("sku") || undefined,
                meta_title: formData.get("meta_title") || undefined,
                meta_description: formData.get("meta_description") || undefined,
                is_active: formData.get("is_active") === "on",
                is_featured: formData.get("is_featured") === "on",
                is_new: formData.get("is_new") === "on",
            };
            // Add category_id and brand_id if selected
            const categoryId = formData.get("category_id");
            const brandId = formData.get("brand_id");
            if (categoryId)
                baseData.category_id = categoryId;
            if (brandId)
                baseData.brand_id = brandId;
            // Weight
            const weight = formData.get("weight_grams");
            if (weight)
                baseData.weight_grams = parseInt(weight);
            if (this.isEditMode && this.productId) {
                await AdminService.updateProduct(this.productId, baseData);
                alert("Cập nhật sản phẩm thành công!");
            }
            else {
                // Validation for create
                if (!baseData.name || baseData.price === undefined) {
                    throw new Error("Missing required fields");
                }
                await AdminService.createProduct(baseData);
                alert("Tạo sản phẩm thành công!");
            }
            window.location.href = "/admin/products.html";
        }
        catch (error) {
            console.error("[ProductEditController] Error saving product:", error);
            alert("Có lỗi xảy ra khi lưu sản phẩm.");
        }
        finally {
            if (submitBtn)
                submitBtn.classList.remove("loading");
        }
    }
}
export const productEditController = new ProductEditController();
export default ProductEditController;
//# sourceMappingURL=ProductEditController.js.map