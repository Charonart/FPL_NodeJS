/**
 * Products Controller — Admin Products Management with modal edit/create
 */

import { AdminService } from "../../api/AdminService.js";
import type {
  AdminProduct,
  AdminProductInput,
  AdminProductListParams,
  AdminProductVariant,
  AdminGift,
} from "../../models/AdminProduct.js";
import {
  renderAdminSidebar,
  renderProductsTable,
  renderPagination,
  renderProductEditForm,
  renderProductImages,
  renderProductImagesTab,
  renderProductVariantsTab,
  renderProductGiftsTab,
} from "../../views/admin/DashboardView.js";

// ============================================
// Types
// ============================================

interface DropdownOption {
  id: string;
  name: string;
}

// ============================================
// Controller
// ============================================

class AdminProductsController {
  // DOM references
  private tableContainer: HTMLElement | null = null;
  private paginationContainer: HTMLElement | null = null;
  private searchInput: HTMLInputElement | null = null;
  private categoryFilter: HTMLSelectElement | null = null;
  private statusFilter: HTMLSelectElement | null = null;
  private modal: HTMLElement | null = null;
  private modalBody: HTMLElement | null = null;
  private modalTitle: HTMLElement | null = null;

  // List state
  private currentPage = 1;
  private totalPages = 1;
  private searchQuery = "";
  private currentCategoryId = "";
  private currentStatus = "";

  // Modal state
  private editingProductId: string | null = null;
  private categories: DropdownOption[] = [];
  private brands: DropdownOption[] = [];

  // Tab data cache (lazy loaded)
  private variantsLoaded = false;
  private giftsLoaded = false;
  private allGiftsCache: AdminGift[] = [];

  // ------------------------------------------
  // Initialization
  // ------------------------------------------

  async init(): Promise<void> {
    console.log("[ProductsController] Init");
    this.renderSidebar();
    this.cacheElements();
    this.bindEvents();
    await this.loadDropdownData();
    await this.loadProducts();
  }

  private renderSidebar(): void {
    const el = document.getElementById("admin-sidebar");
    if (el) el.innerHTML = renderAdminSidebar("products");
  }

  private cacheElements(): void {
    this.tableContainer = document.getElementById("products-table");
    this.paginationContainer = document.getElementById("products-pagination");
    this.searchInput = document.getElementById(
      "search-input",
    ) as HTMLInputElement;
    this.categoryFilter = document.getElementById(
      "category-filter",
    ) as HTMLSelectElement;
    this.statusFilter = document.getElementById(
      "status-filter",
    ) as HTMLSelectElement;
    this.modal = document.getElementById("product-modal");
    this.modalBody = document.getElementById("product-modal-body");
    this.modalTitle = document.getElementById("product-modal-title");
  }

  // ------------------------------------------
  // Dropdown data
  // ------------------------------------------

  private async loadDropdownData(): Promise<void> {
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
        this.categories = (catData.data || []).map((c: any) => ({
          id: c.id,
          name: c.name,
        }));
      } catch {
        this.categories = [];
      }

      try {
        const brandRes = await fetch("/api/v1/admin/brands", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
          },
        });
        const brandData = await brandRes.json();
        this.brands = (brandData.data || []).map((b: any) => ({
          id: b.id,
          name: b.name,
        }));
      } catch {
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
    } catch (err) {
      console.error("[ProductsController] Load dropdown data error:", err);
    }
  }

  private async loadProducts(): Promise<void> {
    if (!this.tableContainer) return;

    try {
      const params: AdminProductListParams = {
        page: this.currentPage,
        limit: 20,
      };

      if (this.searchQuery) params.q = this.searchQuery;
      if (this.currentCategoryId) params.category_id = this.currentCategoryId;
      if (this.currentStatus) params.is_active = this.currentStatus === "true";

      const { products, pagination } = await AdminService.getProducts(params);

      this.totalPages = Math.ceil(pagination.total / pagination.limit) || 1;

      this.tableContainer.innerHTML = renderProductsTable(products);
      this.bindTableActions();

      if (this.paginationContainer) {
        this.paginationContainer.innerHTML = renderPagination(
          pagination.page,
          this.totalPages,
        );
        this.bindPagination();
      }
    } catch (err) {
      console.error("[ProductsController] Load products error:", err);
      this.tableContainer.innerHTML =
        '<p class="text-muted">Lỗi khi tải danh sách sản phẩm.</p>';
    }
  }

  // ------------------------------------------
  // Event Binding
  // ------------------------------------------

  private bindEvents(): void {
    this.bindSearch();
    this.bindFilters();
    this.bindModalControls();
    this.bindLogout();
  }

  private bindSearch(): void {
    document.getElementById("search-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      this.searchQuery = this.searchInput?.value.trim() || "";
      this.currentPage = 1;
      this.loadProducts();
    });
  }

  private bindFilters(): void {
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

  private bindPagination(): void {
    this.paginationContainer?.addEventListener("click", (e) => {
      const btn = (e.target as HTMLElement).closest("[data-page]");
      if (btn) {
        const page = parseInt(btn.getAttribute("data-page") || "1");
        if (page >= 1 && page <= this.totalPages) {
          this.currentPage = page;
          this.loadProducts();
        }
      }
    });
  }

  private bindTableActions(): void {
    this.tableContainer?.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;
      const btn = target.closest("[data-action]") as HTMLElement | null;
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
          this.deleteProduct(id);
          break;
      }
    });
  }

  private bindModalControls(): void {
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

  private bindLogout(): void {
    document.getElementById("logout-btn")?.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.removeItem("auth_token");
      window.location.href = "/auth.html";
    });
  }

  // ------------------------------------------
  // Modal operations
  // ------------------------------------------

  private openCreateModal(): void {
    this.editingProductId = null;
    this.variantsLoaded = false;
    this.giftsLoaded = false;

    if (this.modalTitle) this.modalTitle.textContent = "Thêm sản phẩm mới";
    if (this.modalBody) {
      this.modalBody.innerHTML = renderProductEditForm(
        undefined,
        this.categories,
        this.brands,
      );
    }

    this.showModal();
    this.bindTabEvents();
  }

  private async openEditModal(productId: string): Promise<void> {
    try {
      const product = await AdminService.getProduct(productId);
      this.editingProductId = productId;
      this.variantsLoaded = false;
      this.giftsLoaded = false;

      if (this.modalTitle) this.modalTitle.textContent = "Sửa sản phẩm";
      if (this.modalBody) {
        this.modalBody.innerHTML = renderProductEditForm(
          product,
          this.categories,
          this.brands,
        );
      }

      this.showModal();
      this.bindTabEvents();
      this.bindImageEvents();
    } catch (err) {
      console.error("[ProductsController] Load product error:", err);
      alert("Không thể tải thông tin sản phẩm.");
    }
  }

  private showModal(): void {
    if (this.modal) this.modal.style.display = "flex";
  }

  private closeModal(): void {
    if (this.modal) this.modal.style.display = "none";
    this.editingProductId = null;
    this.variantsLoaded = false;
    this.giftsLoaded = false;
  }

  // ------------------------------------------
  // Tab switching
  // ------------------------------------------

  private bindTabEvents(): void {
    const tabsContainer = this.modalBody?.querySelector(".modal-tabs");
    if (!tabsContainer) return;

    tabsContainer.addEventListener("click", (e) => {
      const btn = (e.target as HTMLElement).closest(".modal-tabs__item");
      if (!btn) return;

      const tabKey = btn.getAttribute("data-tab");
      if (!tabKey) return;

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

  private async handleSave(): Promise<void> {
    const form = document.getElementById(
      "product-modal-form",
    ) as HTMLFormElement | null;
    if (!form) return;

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
      } else {
        await AdminService.createProduct(data);
      }

      this.closeModal();
      await this.loadProducts();
      this.showToast("Lưu sản phẩm thành công!", "success");
    } catch (err) {
      console.error("[ProductsController] Save error:", err);
      this.showToast("Lỗi khi lưu sản phẩm.", "error");
    } finally {
      saveBtn?.classList.remove("loading");
    }
  }

  private collectFormData(form: HTMLFormElement): AdminProductInput {
    const val = (id: string) =>
      (form.querySelector(`#${id}`) as HTMLInputElement | null)?.value.trim() ||
      "";
    const checked = (id: string) =>
      (form.querySelector(`#${id}`) as HTMLInputElement | null)?.checked ??
      false;
    const num = (id: string) => {
      const v = val(id);
      return v ? Number(v) : undefined;
    };

    const data: AdminProductInput = {
      name: val("pm-name"),
      price: Number(val("pm-price")) || 0,
      is_active: checked("pm-is_active"),
      is_featured: checked("pm-is_featured"),
      is_new: checked("pm-is_new"),
    };

    // Slug — include if user provided a custom value
    const slug = val("pm-slug");
    if (slug) data.slug = slug;

    // Optional fields — only include if populated
    const sku = val("pm-sku");
    if (sku) data.sku = sku;

    const origPrice = num("pm-original_price");
    if (origPrice) data.original_price = origPrice;

    const weight = num("pm-weight_grams");
    if (weight) data.weight_grams = weight;

    const desc = val("pm-description");
    if (desc) data.description = desc;

    const shortDesc = val("pm-short_description");
    if (shortDesc) data.short_description = shortDesc;

    const metaTitle = val("pm-meta_title");
    if (metaTitle) data.meta_title = metaTitle;

    const metaDesc = val("pm-meta_description");
    if (metaDesc) data.meta_description = metaDesc;

    const catId = val("pm-category_id");
    if (catId) data.category_id = catId;

    const brandId = val("pm-brand_id");
    if (brandId) data.brand_id = brandId;

    return data;
  }

  // ------------------------------------------
  // Tab 2: Image management
  // ------------------------------------------

  private bindImageEvents(): void {
    const container = document.getElementById("pm-images-container");
    if (!container) return;

    container.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;

      // Set Primary
      const primaryBtn = target.closest(".pm-btn-set-primary");
      if (primaryBtn) {
        const id = primaryBtn.getAttribute("data-image-id");
        if (id) this.handleSetPrimary(id);
        return;
      }

      // Save image (alt_text, display_order)
      const saveBtn = target.closest(".pm-btn-save-image");
      if (saveBtn) {
        const id = saveBtn.getAttribute("data-image-id");
        if (id) this.handleSaveImage(id);
        return;
      }

      // Delete image
      const deleteBtn = target.closest(".pm-btn-delete-image");
      if (deleteBtn) {
        const id = deleteBtn.getAttribute("data-image-id");
        if (id) this.handleDeleteImage(id);
        return;
      }
    });

    // Add image button
    document
      .getElementById("pm-btn-add-image")
      ?.addEventListener("click", () => this.handleAddImage());
  }

  private async handleSetPrimary(imageId: string): Promise<void> {
    try {
      await AdminService.updateProductImage(imageId, { is_primary: true });
      await this.refreshImagesTab();
      this.showToast("Đã đặt ảnh chính.", "success");
    } catch (err) {
      console.error("[ProductsController] Set primary error:", err);
      this.showToast("Không thể đặt ảnh chính.", "error");
    }
  }

  private async handleSaveImage(imageId: string): Promise<void> {
    const altInput = document.querySelector(
      `.pm-img-alt[data-image-id="${imageId}"]`,
    ) as HTMLInputElement | null;
    const orderInput = document.querySelector(
      `.pm-img-order[data-image-id="${imageId}"]`,
    ) as HTMLInputElement | null;

    try {
      await AdminService.updateProductImage(imageId, {
        alt_text: altInput?.value.trim() || "",
        display_order: parseInt(orderInput?.value || "0"),
      });
      await this.refreshImagesTab();
      this.showToast("Đã cập nhật ảnh.", "success");
    } catch (err) {
      console.error("[ProductsController] Save image error:", err);
      this.showToast("Không thể cập nhật ảnh.", "error");
    }
  }

  private async handleAddImage(): Promise<void> {
    if (!this.editingProductId) return;

    const urlInput = document.getElementById(
      "pm-new-image-url",
    ) as HTMLInputElement | null;
    const altInput = document.getElementById(
      "pm-new-image-alt",
    ) as HTMLInputElement | null;
    const orderInput = document.getElementById(
      "pm-new-image-order",
    ) as HTMLInputElement | null;
    const primaryInput = document.getElementById(
      "pm-new-image-primary",
    ) as HTMLInputElement | null;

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
      if (urlInput) urlInput.value = "";
      if (altInput) altInput.value = "";
      if (orderInput) orderInput.value = "0";
      if (primaryInput) primaryInput.checked = false;

      await this.refreshImagesTab();
      this.showToast("Đã thêm ảnh.", "success");
    } catch (err) {
      console.error("[ProductsController] Add image error:", err);
      this.showToast("Không thể thêm ảnh.", "error");
    }
  }

  private async handleDeleteImage(imageId: string): Promise<void> {
    if (!confirm("Xóa ảnh này?")) return;

    try {
      await AdminService.deleteProductImage(imageId);
      await this.refreshImagesTab();
      this.showToast("Đã xóa ảnh.", "success");
    } catch (err) {
      console.error("[ProductsController] Delete image error:", err);
      this.showToast("Không thể xóa ảnh.", "error");
    }
  }

  private async refreshImagesTab(): Promise<void> {
    if (!this.editingProductId) return;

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

  private async loadVariantsTab(): Promise<void> {
    if (!this.editingProductId) return;

    try {
      const variants = await AdminService.getProductVariants(
        this.editingProductId,
      );
      const container = document.getElementById("pm-variants-container");
      if (container) {
        container.innerHTML = renderProductVariantsTab(variants);
        this.bindVariantEvents();
      }
      this.variantsLoaded = true;
    } catch (err) {
      console.error("[ProductsController] Load variants error:", err);
    }
  }

  private bindVariantEvents(): void {
    const container = document.getElementById("pm-variants-container");
    if (!container) return;

    // Table row actions (edit/delete)
    container.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;

      const editBtn = target.closest(".pm-btn-edit-variant");
      if (editBtn) {
        const id = editBtn.getAttribute("data-variant-id");
        if (id) this.handleEditVariant(id);
        return;
      }

      const deleteBtn = target.closest(".pm-btn-delete-variant");
      if (deleteBtn) {
        const id = deleteBtn.getAttribute("data-variant-id");
        if (id) this.handleDeleteVariant(id);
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

  private async handleSaveVariant(): Promise<void> {
    if (!this.editingProductId) return;

    const getVal = (id: string) =>
      (document.getElementById(id) as HTMLInputElement | null)?.value.trim() ||
      "";

    const data: any = {
      stock_quantity: parseInt(getVal("pm-v-stock")) || 0,
      is_active:
        (document.getElementById("pm-v-active") as HTMLInputElement | null)
          ?.checked ?? true,
    };

    const sku = getVal("pm-v-sku");
    if (sku) data.sku = sku;
    const color = getVal("pm-v-color");
    if (color) data.color = color;
    const size = getVal("pm-v-size");
    if (size) data.size = size;
    const capacity = getVal("pm-v-capacity");
    if (capacity) data.capacity = capacity;
    const price = getVal("pm-v-price");
    if (price) data.price_override = Number(price);

    const editingId = (
      document.getElementById("pm-v-editing-id") as HTMLInputElement | null
    )?.value;

    try {
      if (editingId) {
        await AdminService.updateProductVariant(editingId, data);
        this.showToast("Đã cập nhật biến thể.", "success");
      } else {
        await AdminService.createProductVariant(this.editingProductId, data);
        this.showToast("Đã thêm biến thể.", "success");
      }

      this.variantsLoaded = false;
      await this.loadVariantsTab();
    } catch (err) {
      console.error("[ProductsController] Save variant error:", err);
      this.showToast("Lỗi khi lưu biến thể.", "error");
    }
  }

  private handleEditVariant(variantId: string): void {
    // Find the row and populate the form
    const row = document.querySelector(`tr[data-variant-id="${variantId}"]`);
    if (!row) return;

    const cells = row.querySelectorAll("td");
    const setVal = (id: string, v: string) => {
      const el = document.getElementById(id) as HTMLInputElement | null;
      if (el) el.value = v === "—" ? "" : v;
    };

    setVal("pm-v-sku", cells[0]?.textContent || "");
    setVal("pm-v-color", cells[1]?.textContent || "");
    setVal("pm-v-size", cells[2]?.textContent || "");
    setVal("pm-v-capacity", cells[3]?.textContent || "");
    // Price — strip formatting
    const priceText = cells[4]?.textContent || "";
    setVal(
      "pm-v-price",
      priceText === "—" ? "" : priceText.replace(/[^\d]/g, ""),
    );
    setVal("pm-v-stock", cells[5]?.textContent || "0");

    // is_active
    const activeBadge = cells[6]?.querySelector(".badge--success");
    const activeCheck = document.getElementById(
      "pm-v-active",
    ) as HTMLInputElement | null;
    if (activeCheck) activeCheck.checked = !!activeBadge;

    // Store editing ID
    const hiddenId = document.getElementById(
      "pm-v-editing-id",
    ) as HTMLInputElement | null;
    if (hiddenId) hiddenId.value = variantId;

    // Update form title and show cancel button
    const title = document.getElementById("pm-variant-form-title");
    if (title) title.textContent = "Sửa biến thể";
    const cancelBtn = document.getElementById("pm-btn-cancel-variant");
    if (cancelBtn) cancelBtn.style.display = "inline-block";
  }

  private resetVariantForm(): void {
    const ids = [
      "pm-v-sku",
      "pm-v-color",
      "pm-v-size",
      "pm-v-capacity",
      "pm-v-price",
    ];
    ids.forEach((id) => {
      const el = document.getElementById(id) as HTMLInputElement | null;
      if (el) el.value = "";
    });
    const stock = document.getElementById(
      "pm-v-stock",
    ) as HTMLInputElement | null;
    if (stock) stock.value = "0";

    const active = document.getElementById(
      "pm-v-active",
    ) as HTMLInputElement | null;
    if (active) active.checked = true;

    const hiddenId = document.getElementById(
      "pm-v-editing-id",
    ) as HTMLInputElement | null;
    if (hiddenId) hiddenId.value = "";

    const title = document.getElementById("pm-variant-form-title");
    if (title) title.textContent = "Thêm biến thể";
    const cancelBtn = document.getElementById("pm-btn-cancel-variant");
    if (cancelBtn) cancelBtn.style.display = "none";
  }

  private async handleDeleteVariant(variantId: string): Promise<void> {
    if (!confirm("Xóa biến thể này?")) return;

    try {
      await AdminService.deleteProductVariant(variantId);
      this.showToast("Đã xóa biến thể.", "success");
      this.variantsLoaded = false;
      await this.loadVariantsTab();
    } catch (err) {
      console.error("[ProductsController] Delete variant error:", err);
      this.showToast("Không thể xóa biến thể.", "error");
    }
  }

  // ------------------------------------------
  // Tab 4: Gift management
  // ------------------------------------------

  private async loadGiftsTab(): Promise<void> {
    if (!this.editingProductId) return;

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
    } catch (err) {
      console.error("[ProductsController] Load gifts error:", err);
      const container = document.getElementById("pm-gifts-container");
      if (container) {
        container.innerHTML =
          '<p class="text-muted text-xs">Lỗi khi tải quà tặng.</p>';
      }
    }
  }

  private bindGiftEvents(): void {
    // Add gift
    document
      .getElementById("pm-btn-add-gift")
      ?.addEventListener("click", () => this.handleAddGift());

    // Remove gift (delegation)
    document.getElementById("pm-gift-list")?.addEventListener("click", (e) => {
      const btn = (e.target as HTMLElement).closest(".pm-btn-remove-gift");
      if (btn) {
        const giftId = btn.getAttribute("data-gift-id");
        if (giftId) this.handleRemoveGift(giftId);
      }
    });
  }

  private async handleAddGift(): Promise<void> {
    if (!this.editingProductId) return;

    const select = document.getElementById(
      "pm-gift-select",
    ) as HTMLSelectElement | null;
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
    } catch (err) {
      console.error("[ProductsController] Add gift error:", err);
      this.showToast("Không thể thêm quà tặng.", "error");
    }
  }

  private async handleRemoveGift(giftId: string): Promise<void> {
    if (!this.editingProductId) return;
    if (!confirm("Gỡ quà tặng này?")) return;

    try {
      await AdminService.removeProductGift(this.editingProductId, giftId);
      this.showToast("Đã gỡ quà tặng.", "success");
      this.giftsLoaded = false;
      await this.loadGiftsTab();
    } catch (err) {
      console.error("[ProductsController] Remove gift error:", err);
      this.showToast("Không thể gỡ quà tặng.", "error");
    }
  }

  // ------------------------------------------
  // Table actions
  // ------------------------------------------

  private async toggleStatus(productId: string): Promise<void> {
    try {
      const row = document.querySelector(`tr[data-product-id="${productId}"]`);
      const isActive = row
        ?.querySelector(".status-badge")
        ?.classList.contains("status-badge--active");

      await AdminService.toggleProductStatus(productId, !isActive);
      await this.loadProducts();
    } catch (err) {
      console.error("[ProductsController] Toggle error:", err);
      alert("Có lỗi khi cập nhật trạng thái.");
    }
  }

  private async deleteProduct(productId: string): Promise<void> {
    if (!confirm("Bạn có chắc muốn xóa sản phẩm này?")) return;

    try {
      await AdminService.deleteProduct(productId);
      await this.loadProducts();
      this.showToast("Đã xóa sản phẩm.", "success");
    } catch (err) {
      console.error("[ProductsController] Delete error:", err);
      alert("Có lỗi khi xóa sản phẩm.");
    }
  }

  // ------------------------------------------
  // Toast notification
  // ------------------------------------------

  private showToast(
    message: string,
    type: "success" | "error" = "success",
  ): void {
    const toast = document.createElement("div");
    toast.className = `toast toast--${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => toast.remove(), 3000);
  }
}

export const adminProductsController = new AdminProductsController();
export default AdminProductsController;
