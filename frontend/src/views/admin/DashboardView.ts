/**
 * Admin Dashboard View - Render admin dashboard components
 */

import type { DashboardStats } from "../../models/Dashboard.js";
import type {
  AdminProduct,
  AdminProductImage,
  AdminProductVariant,
  AdminGift,
  AdminCategory,
  AdminBrand,
  AdminGiftFull,
} from "../../models/AdminProduct.js";
import type { AdminOrder } from "../../models/AdminOrder.js";
import { formatPrice, formatDate } from "../../utils/FormatHelper.js";
import { getProductImage, getImageSrc } from "../../utils/ImageHelper.js";

/**
 * Render sidebar navigation
 */
export function renderAdminSidebar(activePage: string = "dashboard"): string {
  const navItems = [
    {
      id: "dashboard",
      icon: "grid",
      label: "Dashboard",
      href: "/admin/index.html",
    },
    {
      id: "products",
      icon: "package",
      label: "Sản phẩm",
      href: "/admin/products.html",
    },
    {
      id: "orders",
      icon: "shopping-cart",
      label: "Đơn hàng",
      href: "/admin/orders.html",
    },
    {
      id: "categories",
      icon: "folder",
      label: "Danh mục",
      href: "/admin/categories.html",
    },
    {
      id: "brands",
      icon: "tag",
      label: "Thương hiệu",
      href: "/admin/brands.html",
    },
    {
      id: "gifts",
      icon: "gift",
      label: "Quà tặng",
      href: "/admin/gifts.html",
    },
  ];

  return `
    <aside class="admin-sidebar">
      <div class="admin-sidebar__header">
        <a href="/admin/index.html" class="admin-sidebar__logo">
          BRUTÁL
          <span>ADMIN PANEL</span>
        </a>
      </div>
      
      <nav class="admin-nav">
        <div class="admin-nav__section">
          <div class="admin-nav__title">Menu</div>
          ${navItems
            .map(
              (item) => `
            <a href="${item.href}" class="admin-nav__link ${activePage === item.id ? "active" : ""}">
              ${getIcon(item.icon)}
              ${item.label}
            </a>
          `,
            )
            .join("")}
        </div>
        
        <div class="admin-nav__section">
          <div class="admin-nav__title">Khác</div>
          <a href="/" class="admin-nav__link" target="_blank">
            ${getIcon("external-link")}
            Xem Website
          </a>
          <a href="#" class="admin-nav__link" id="logout-btn">
            ${getIcon("log-out")}
            Đăng xuất
          </a>
        </div>
      </nav>
    </aside>
  `;
}

/**
 * Render stats cards
 */
export function renderStatsCards(stats: DashboardStats): string {
  return `
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-card__label">Tổng sản phẩm</div>
        <div class="stat-card__value">${stats.totalProducts}</div>
      </div>
      <div class="stat-card">
        <div class="stat-card__label">Tổng đơn hàng</div>
        <div class="stat-card__value">${stats.totalOrders}</div>
      </div>
      <div class="stat-card">
        <div class="stat-card__label">Doanh thu</div>
        <div class="stat-card__value">${formatPrice(stats.totalRevenue)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-card__label">Người dùng</div>
        <div class="stat-card__value">${stats.totalUsers}</div>
      </div>
    </div>
  `;
}

/**
 * Render recent orders table
 */
export function renderRecentOrders(
  orders: DashboardStats["recentOrders"],
): string {
  if (!orders || orders.length === 0) {
    return `<p class="text-muted">Chưa có đơn hàng nào.</p>`;
  }

  return `
    <table class="data-table">
      <thead>
        <tr>
          <th>Mã đơn</th>
          <th>Khách hàng</th>
          <th>Tổng tiền</th>
          <th>Trạng thái</th>
          <th>Ngày tạo</th>
        </tr>
      </thead>
      <tbody>
        ${orders
          .map(
            (order) => `
          <tr>
            <td><code>${order.id.slice(0, 8)}...</code></td>
            <td>${order.user_name}</td>
            <td>${formatPrice(order.total_amount)}</td>
            <td><span class="status-badge status-badge--${getStatusClass(order.status)}">${order.status}</span></td>
            <td>${formatDate(order.created_at)}</td>
          </tr>
        `,
          )
          .join("")}
      </tbody>
    </table>
  `;
}

/**
 * Render top products
 */
export function renderTopProducts(
  products: DashboardStats["topProducts"],
): string {
  if (!products || products.length === 0) {
    return `<p class="text-muted">Chưa có dữ liệu.</p>`;
  }

  return `
    <table class="data-table">
      <thead>
        <tr>
          <th>Sản phẩm</th>
          <th>Đã bán</th>
          <th>Doanh thu</th>
        </tr>
      </thead>
      <tbody>
        ${products
          .map(
            (product) => `
          <tr>
            <td>${product.name}</td>
            <td>${product.sold_count}</td>
            <td>${formatPrice(product.revenue)}</td>
          </tr>
        `,
          )
          .join("")}
      </tbody>
    </table>
  `;
}

/**
 * Render products table (admin)
 */
export function renderProductsTable(products: AdminProduct[]): string {
  if (!products || products.length === 0) {
    return `
      <div class="empty-state">
        <p>Chưa có sản phẩm nào.</p>
      </div>
    `;
  }

  return `
    <table class="data-table">
      <thead>
        <tr>
          <th>Ảnh</th>
          <th>Tên sản phẩm</th>
          <th>SKU</th>
          <th>Giá</th>
          <th>Danh mục</th>
          <th>Trạng thái</th>
          <th>Đã bán</th>
          <th>Thao tác</th>
        </tr>
      </thead>
      <tbody>
        ${products
          .map(
            (product) => `
          <tr data-product-id="${product.id}">
            <td>
              <img src="${getProductImage(product)}" alt="${product.name}" class="data-table__image" />
            </td>
            <td>
              <strong>${product.name}</strong>
              ${product.brand ? `<br><span class="text-sm text-muted">${product.brand.name}</span>` : ""}
            </td>
            <td><code>${product.sku || "-"}</code></td>
            <td>
              ${formatPrice(product.price)}
              ${product.original_price ? `<br><span class="price-original">${formatPrice(product.original_price)}</span>` : ""}
            </td>
            <td>${product.category?.name || "-"}</td>
            <td>
              <span class="status-badge status-badge--${product.is_active ? "active" : "inactive"}">
                ${product.is_active ? "Active" : "Inactive"}
              </span>
            </td>
            <td>${product.sold_count}</td>
            <td>
              <div class="data-table__actions">
                <button class="btn-action btn-action--edit" data-action="edit" data-id="${product.id}">Sửa</button>
                <button class="btn-action btn-action--toggle" data-action="toggle" data-id="${product.id}">
                  ${product.is_active ? "Ẩn" : "Hiện"}
                </button>
                <button class="btn-action btn-action--delete" data-action="delete" data-id="${product.id}">Xóa</button>
              </div>
            </td>
          </tr>
        `,
          )
          .join("")}
      </tbody>
    </table>
  `;
}

/**
 * Render pagination
 */
export function renderPagination(current: number, total: number): string {
  const pages: number[] = [];
  const maxVisible = 5;

  let start = Math.max(1, current - Math.floor(maxVisible / 2));
  let end = Math.min(total, start + maxVisible - 1);

  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1);
  }

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  return `
    <div class="pagination">
      <button class="pagination__btn" data-page="${current - 1}" ${current === 1 ? "disabled" : ""}>
        ← Trước
      </button>
      ${pages
        .map(
          (page) => `
        <button class="pagination__btn ${page === current ? "active" : ""}" data-page="${page}">
          ${page}
        </button>
      `,
        )
        .join("")}
      <button class="pagination__btn" data-page="${current + 1}" ${current === total ? "disabled" : ""}>
        Sau →
      </button>
    </div>
  `;
}

// Helper: Get icon SVG
function getIcon(name: string): string {
  const icons: Record<string, string> = {
    grid: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
    package:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16.5 9.4l-9-5.19M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
    "shopping-cart":
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>',
    folder:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>',
    tag: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>',
    gift: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z"/></svg>',
    "external-link":
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    "log-out":
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
  };
  return icons[name] || "";
}

// Helper: Get status class
function getStatusClass(status: string): string {
  const statusMap: Record<string, string> = {
    pending: "pending",
    processing: "pending",
    completed: "completed",
    cancelled: "inactive",
    active: "active",
    inactive: "inactive",
  };
  return statusMap[status.toLowerCase()] || "pending";
}

/**
 * Get status label in Vietnamese
 */
function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    pending: "Chờ xác nhận",
    processing: "Đang xử lý",
    shipping: "Đang giao",
    completed: "Hoàn thành",
    cancelled: "Đã hủy",
  };
  return labels[status] || status;
}

/**
 * Render orders table (admin)
 */
export function renderOrdersTable(
  orders: Array<{
    id: string;
    order_number: string;
    user_name: string;
    total_amount: number;
    status: string;
    payment_status: string;
    created_at: string;
  }>,
): string {
  if (!orders || orders.length === 0) {
    return `
      <div class="empty-state">
        <p>Chưa có đơn hàng nào.</p>
      </div>
    `;
  }

  const rows = orders
    .map(
      (order) => `
    <tr>
      <td><strong>${order.order_number}</strong></td>
      <td>${order.user_name}</td>
      <td>${new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(order.total_amount)}</td>
      <td>
        <span class="badge badge--${getStatusClass(order.status)}">
          ${getStatusLabel(order.status)}
        </span>
      </td>
      <td>${new Date(order.created_at).toLocaleDateString("vi-VN")}</td>
      <td>
        <button class="btn-action btn-action--view" data-action="view" data-id="${order.id}">Chi tiết</button>
      </td>
    </tr>
  `,
    )
    .join("");

  return `
    <table class="data-table">
      <thead>
        <tr>
          <th>Mã đơn</th>
          <th>Khách hàng</th>
          <th>Tổng tiền</th>
          <th>Trạng thái</th>
          <th>Ngày đặt</th>
          <th>Thao tác</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
      </tbody>
    </table>
  `;
}

/**
 * Render order detail (modal content)
 */
export function renderOrderDetail(order: {
  id: string;
  order_number: string;
  user_name: string;
  user_email: string;
  status: string;
  total_amount: number;
  shipping_address: string;
  payment_method: string;
  payment_status: string;
  note?: string;
  items?: Array<{
    product_name: string;
    quantity: number;
    price: number;
    subtotal: number;
  }>;
  created_at: string;
}): string {
  const itemsHtml =
    order.items
      ?.map(
        (item) => `
    <tr>
      <td>${item.product_name}</td>
      <td class="text-right">${item.quantity}</td>
      <td class="text-right">${new Intl.NumberFormat("vi-VN").format(item.price)}đ</td>
      <td class="text-right">${new Intl.NumberFormat("vi-VN").format(item.subtotal)}đ</td>
    </tr>
  `,
      )
      .join("") || '<tr><td colspan="4">Không có thông tin sản phẩm</td></tr>';

  return `
    <div class="order-detail">
      <div class="order-detail__header">
        <div>
          <strong>Mã đơn:</strong> ${order.order_number}<br>
          <strong>Ngày đặt:</strong> ${new Date(order.created_at).toLocaleString("vi-VN")}
        </div>
        <span class="badge badge--${getStatusClass(order.status)}">${getStatusLabel(order.status)}</span>
      </div>
      
      <div class="order-detail__section">
        <h4>Thông tin khách hàng</h4>
        <p><strong>Tên:</strong> ${order.user_name}</p>
        <p><strong>Email:</strong> ${order.user_email}</p>
        <p><strong>Địa chỉ:</strong> ${order.shipping_address}</p>
      </div>

      <div class="order-detail__section">
        <h4>Sản phẩm</h4>
        <table class="data-table data-table--small">
          <thead>
            <tr>
              <th>Sản phẩm</th>
              <th class="text-right">SL</th>
              <th class="text-right">Đơn giá</th>
              <th class="text-right">Thành tiền</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
          <tfoot>
            <tr>
              <td colspan="3" class="text-right"><strong>Tổng cộng:</strong></td>
              <td class="text-right"><strong>${new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(order.total_amount)}</strong></td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div class="order-detail__section">
        <h4>Thanh toán</h4>
        <p><strong>Phương thức:</strong> ${order.payment_method}</p>
        <p><strong>Trạng thái:</strong> ${order.payment_status}</p>
        ${order.note ? `<p><strong>Ghi chú:</strong> ${order.note}</p>` : ""}
      </div>
    </div>
  `;
}

// ============================================
// TABBED PRODUCT MODAL
// ============================================

type TabName = "info" | "images" | "variants" | "gifts";

/**
 * Render tab navigation bar
 */
export function renderProductTabs(activeTab: TabName, isEdit: boolean): string {
  const tabs: { key: TabName; label: string; editOnly: boolean }[] = [
    { key: "info", label: "Thông tin", editOnly: false },
    { key: "images", label: "Hình ảnh", editOnly: true },
    { key: "variants", label: "Biến thể", editOnly: true },
    { key: "gifts", label: "Quà tặng", editOnly: true },
  ];

  return `
    <div class="modal-tabs">
      ${tabs
        .filter((t) => !t.editOnly || isEdit)
        .map(
          (t) =>
            `<button type="button" class="modal-tabs__item ${activeTab === t.key ? "modal-tabs__item--active" : ""}" data-tab="${t.key}">${t.label}</button>`,
        )
        .join("")}
    </div>
  `;
}

/**
 * Render product edit modal content (top-level wrapper with tabs)
 */
export function renderProductEditForm(
  product?: AdminProduct,
  categories: Array<{ id: string; name: string }> = [],
  brands: Array<{ id: string; name: string }> = [],
): string {
  const isEdit = !!product;

  return `
    ${renderProductTabs("info", isEdit)}
    <div class="tab-panels">
      <div class="tab-panel tab-panel--active" data-panel="info">
        ${renderProductInfoTab(product, categories, brands)}
      </div>
      ${
        isEdit
          ? `
      <div class="tab-panel" data-panel="images">
        <div id="pm-images-container">
          ${renderProductImagesTab(product.images || [])}
        </div>
      </div>
      <div class="tab-panel" data-panel="variants">
        <div id="pm-variants-container">
          <p class="text-muted text-xs">Đang tải biến thể...</p>
        </div>
      </div>
      <div class="tab-panel" data-panel="gifts">
        <div id="pm-gifts-container">
          <p class="text-muted text-xs">Đang tải quà tặng...</p>
        </div>
      </div>
      `
          : ""
      }
    </div>
  `;
}

/**
 * Tab 1: Product Info form
 */
export function renderProductInfoTab(
  product?: AdminProduct,
  categories: Array<{ id: string; name: string }> = [],
  brands: Array<{ id: string; name: string }> = [],
): string {
  const isEdit = !!product;

  const categoryOptions = categories
    .map(
      (c) =>
        `<option value="${c.id}" ${product?.category?.name === c.name ? "selected" : ""}>${c.name}</option>`,
    )
    .join("");

  const brandOptions = brands
    .map(
      (b) =>
        `<option value="${b.id}" ${product?.brand?.name === b.name ? "selected" : ""}>${b.name}</option>`,
    )
    .join("");

  return `
    <form id="product-modal-form" class="admin-form">
      <div class="grid grid-2" style="gap: var(--space-4)">
        <!-- Left Column -->
        <div>
          <div class="form-group">
            <label for="pm-name">Tên sản phẩm *</label>
            <input type="text" id="pm-name" name="name" class="input" required minlength="3"
              value="${isEdit ? product.name : ""}" />
          </div>
          <div class="form-group">
            <label for="pm-slug">Slug</label>
            <input type="text" id="pm-slug" name="slug" class="input"
              value="${isEdit ? product.slug || "" : ""}" placeholder="Tự động từ tên (để trống nếu muốn)" />
          </div>
          <div class="form-group">
            <label for="pm-short_description">Mô tả ngắn</label>
            <textarea id="pm-short_description" name="short_description" class="input textarea" rows="2">${isEdit ? product.short_description || "" : ""}</textarea>
          </div>
          <div class="form-group">
            <label for="pm-description">Mô tả chi tiết</label>
            <textarea id="pm-description" name="description" class="input textarea" rows="3">${isEdit ? product.description || "" : ""}</textarea>
          </div>
          <div class="grid grid-2" style="gap: var(--space-3)">
            <div class="form-group">
              <label for="pm-price">Giá bán (VND) *</label>
              <input type="number" id="pm-price" name="price" class="input" required min="0"
                value="${isEdit ? product.price : ""}" />
            </div>
            <div class="form-group">
              <label for="pm-original_price">Giá gốc (VND)</label>
              <input type="number" id="pm-original_price" name="original_price" class="input" min="0"
                value="${isEdit && product.original_price ? product.original_price : ""}" />
            </div>
          </div>
          <div class="grid grid-2" style="gap: var(--space-3)">
            <div class="form-group">
              <label for="pm-sku">SKU</label>
              <input type="text" id="pm-sku" name="sku" class="input"
                value="${isEdit ? product.sku || "" : ""}" />
            </div>
            <div class="form-group">
              <label for="pm-weight_grams">Trọng lượng (gram)</label>
              <input type="number" id="pm-weight_grams" name="weight_grams" class="input" min="0"
                value="${isEdit && product.weight_grams ? product.weight_grams : ""}" />
            </div>
          </div>
        </div>

        <!-- Right Column -->
        <div>
          <div class="form-group">
            <label for="pm-category_id">Danh mục</label>
            <select id="pm-category_id" name="category_id" class="input select">
              <option value="">-- Chọn danh mục --</option>
              ${categoryOptions}
            </select>
          </div>
          <div class="form-group">
            <label for="pm-brand_id">Thương hiệu</label>
            <select id="pm-brand_id" name="brand_id" class="input select">
              <option value="">-- Chọn thương hiệu --</option>
              ${brandOptions}
            </select>
          </div>
          <div class="form-group">
            <label for="pm-meta_title">Meta Title</label>
            <input type="text" id="pm-meta_title" name="meta_title" class="input"
              value="${isEdit ? product.meta_title || "" : ""}" />
          </div>
          <div class="form-group">
            <label for="pm-meta_description">Meta Description</label>
            <textarea id="pm-meta_description" name="meta_description" class="input textarea" rows="2">${isEdit ? product.meta_description || "" : ""}</textarea>
          </div>
          <div style="display: flex; gap: var(--space-4); margin-top: var(--space-2)">
            <label class="checkbox-label">
              <input type="checkbox" id="pm-is_active" name="is_active" ${!isEdit || product.is_active ? "checked" : ""} />
              <span>Active</span>
            </label>
            <label class="checkbox-label">
              <input type="checkbox" id="pm-is_featured" name="is_featured" ${isEdit && product.is_featured ? "checked" : ""} />
              <span>Nổi bật</span>
            </label>
            <label class="checkbox-label">
              <input type="checkbox" id="pm-is_new" name="is_new" ${isEdit && product.is_new ? "checked" : ""} />
              <span>Mới</span>
            </label>
          </div>
        </div>
      </div>
    </form>
  `;
}

// ============================================
// Tab 2: Images
// ============================================

/**
 * Render the full images tab content
 */
export function renderProductImagesTab(images: AdminProductImage[]): string {
  const imageCards =
    images.length === 0
      ? '<p class="text-muted text-xs">Chưa có hình ảnh nào</p>'
      : images
          .sort((a, b) => a.display_order - b.display_order)
          .map(
            (img) => `
          <div class="pm-image-card ${img.is_primary ? "pm-image-card--primary" : ""}" data-image-id="${img.id}">
            <div class="pm-image-card__preview">
              <img src="${getImageSrc(img.image_url)}" alt="${img.alt_text || ""}" />
              ${img.is_primary ? '<span class="pm-image-card__badge">Chính</span>' : ""}
            </div>
            <div class="pm-image-card__fields">
              <input type="text" class="input input--sm pm-img-alt" data-image-id="${img.id}"
                value="${img.alt_text || ""}" placeholder="Alt text" />
              <input type="number" class="input input--sm pm-img-order" data-image-id="${img.id}"
                value="${img.display_order}" min="0" style="width: 60px" title="Thứ tự" />
            </div>
            <div class="pm-image-card__actions">
              ${!img.is_primary ? `<button type="button" class="btn btn-xs btn-outline pm-btn-set-primary" data-image-id="${img.id}" title="Đặt làm ảnh chính">⭐ Chính</button>` : ""}
              <button type="button" class="btn btn-xs btn-outline pm-btn-save-image" data-image-id="${img.id}" title="Lưu thay đổi">💾</button>
              <button type="button" class="btn btn-xs btn-danger pm-btn-delete-image" data-image-id="${img.id}" title="Xóa">✕</button>
            </div>
          </div>
        `,
          )
          .join("");

  return `
    <div class="pm-images-grid">${imageCards}</div>
    <div class="pm-image-add" style="margin-top: var(--space-3)">
      <div style="display: flex; gap: 8px; align-items: end; flex-wrap: wrap">
        <div class="form-group" style="flex: 1; min-width: 200px; margin: 0">
          <label class="text-xs text-upper">URL ảnh *</label>
          <input type="text" id="pm-new-image-url" class="input" placeholder="https://... hoặc /uploads/..." />
        </div>
        <div class="form-group" style="min-width: 120px; margin: 0">
          <label class="text-xs text-upper">Alt text</label>
          <input type="text" id="pm-new-image-alt" class="input" placeholder="Mô tả ảnh" />
        </div>
        <div class="form-group" style="width: 70px; margin: 0">
          <label class="text-xs text-upper">Thứ tự</label>
          <input type="number" id="pm-new-image-order" class="input" value="0" min="0" />
        </div>
        <label class="checkbox-label" style="margin-bottom: 4px">
          <input type="checkbox" id="pm-new-image-primary" />
          <span class="text-xs">Ảnh chính</span>
        </label>
        <button type="button" class="btn btn-secondary" id="pm-btn-add-image">Thêm ảnh</button>
      </div>
    </div>
  `;
}

/**
 * Legacy render for backward compat (used by dashboard top products etc.)
 */
export function renderProductImages(
  images: Array<{ id?: string; image_url: string; is_primary?: boolean }>,
): string {
  if (!images || images.length === 0) {
    return '<span class="text-muted text-xs">Chưa có ảnh nào</span>';
  }

  return images
    .map(
      (img) => `
      <div class="pm-image-item" style="position: relative; width: 72px; height: 72px; border: 1px solid var(--concrete-300); overflow: hidden;" data-image-id="${img.id || ""}">
        <img src="${getImageSrc(img.image_url)}" alt="" style="width: 100%; height: 100%; object-fit: cover;" />
        ${img.is_primary ? '<span style="position: absolute; top: 0; left: 0; background: #2563eb; color: #fff; font-size: 8px; padding: 1px 4px; text-transform: uppercase; font-weight: 700;">Chính</span>' : ""}
      </div>
    `,
    )
    .join("");
}

// ============================================
// Tab 3: Variants
// ============================================

/**
 * Render the full variants tab content
 */
export function renderProductVariantsTab(
  variants: AdminProductVariant[],
): string {
  const rows =
    variants.length === 0
      ? '<tr><td colspan="8" class="text-muted text-center">Chưa có biến thể nào</td></tr>'
      : variants
          .map(
            (v) => `
          <tr data-variant-id="${v.id}">
            <td>${v.sku || "—"}</td>
            <td>${v.color || "—"}</td>
            <td>${v.size || "—"}</td>
            <td>${v.capacity || "—"}</td>
            <td>${v.price_override !== null ? formatPrice(v.price_override) : "—"}</td>
            <td>${v.stock_quantity}</td>
            <td>${v.is_active ? '<span class="badge badge--success">Active</span>' : '<span class="badge badge--muted">Ẩn</span>'}</td>
            <td>
              <button type="button" class="btn btn-xs btn-outline pm-btn-edit-variant" data-variant-id="${v.id}">Sửa</button>
              <button type="button" class="btn btn-xs btn-danger pm-btn-delete-variant" data-variant-id="${v.id}">Xóa</button>
            </td>
          </tr>
        `,
          )
          .join("");

  return `
    <div class="table-responsive">
      <table class="admin-table admin-table--compact">
        <thead>
          <tr>
            <th>SKU</th>
            <th>Màu</th>
            <th>Size</th>
            <th>Capacity</th>
            <th>Giá</th>
            <th>Kho</th>
            <th>Trạng thái</th>
            <th style="width: 120px">Thao tác</th>
          </tr>
        </thead>
        <tbody id="pm-variant-rows">${rows}</tbody>
      </table>
    </div>

    <!-- Inline Add/Edit Form -->
    <div id="pm-variant-form" class="pm-variant-form" style="margin-top: var(--space-3)">
      <h4 class="text-xs text-upper" style="margin-bottom: var(--space-2)" id="pm-variant-form-title">Thêm biến thể</h4>
      <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: end">
        <div class="form-group" style="margin: 0">
          <label class="text-xs">SKU</label>
          <input type="text" id="pm-v-sku" class="input input--sm" placeholder="SKU" style="width: 100px" />
        </div>
        <div class="form-group" style="margin: 0">
          <label class="text-xs">Màu</label>
          <input type="text" id="pm-v-color" class="input input--sm" placeholder="Màu" style="width: 80px" />
        </div>
        <div class="form-group" style="margin: 0">
          <label class="text-xs">Size</label>
          <input type="text" id="pm-v-size" class="input input--sm" placeholder="Size" style="width: 60px" />
        </div>
        <div class="form-group" style="margin: 0">
          <label class="text-xs">Capacity</label>
          <input type="text" id="pm-v-capacity" class="input input--sm" placeholder="Dung tích" style="width: 80px" />
        </div>
        <div class="form-group" style="margin: 0">
          <label class="text-xs">Giá riêng</label>
          <input type="number" id="pm-v-price" class="input input--sm" placeholder="0" min="0" style="width: 100px" />
        </div>
        <div class="form-group" style="margin: 0">
          <label class="text-xs">Kho *</label>
          <input type="number" id="pm-v-stock" class="input input--sm" value="0" min="0" style="width: 70px" />
        </div>
        <label class="checkbox-label" style="margin-bottom: 4px">
          <input type="checkbox" id="pm-v-active" checked />
          <span class="text-xs">Active</span>
        </label>
        <button type="button" class="btn btn-secondary btn-sm" id="pm-btn-save-variant">Lưu</button>
        <button type="button" class="btn btn-outline btn-sm" id="pm-btn-cancel-variant" style="display: none">Hủy</button>
      </div>
      <input type="hidden" id="pm-v-editing-id" value="" />
    </div>
  `;
}

// ============================================
// Tab 4: Gifts
// ============================================

/**
 * Render the full gifts tab content
 */
export function renderProductGiftsTab(
  productGifts: any[],
  allGifts: AdminGift[],
): string {
  const giftList =
    productGifts.length === 0
      ? '<p class="text-muted text-xs">Chưa có quà tặng nào</p>'
      : productGifts
          .map(
            (pg) => `
          <div class="pm-gift-item" data-gift-id="${pg.gift_id || pg.id}">
            <div class="pm-gift-item__info">
              <strong>${pg.name || pg.gift?.name || "Quà tặng"}</strong>
              <span class="text-muted text-xs">${pg.gift_type || pg.gift?.gift_type || ""}</span>
            </div>
            <button type="button" class="btn btn-xs btn-danger pm-btn-remove-gift" data-gift-id="${pg.gift_id || pg.id}">Gỡ</button>
          </div>
        `,
          )
          .join("");

  // Filter out already-attached gifts
  const attachedIds = new Set(productGifts.map((pg) => pg.gift_id || pg.id));
  const available = allGifts.filter((g) => !attachedIds.has(g.id));

  const giftOptions = available
    .map((g) => `<option value="${g.id}">${g.name} (${g.gift_type})</option>`)
    .join("");

  return `
    <div id="pm-gift-list">${giftList}</div>
    ${
      available.length > 0
        ? `
    <div style="margin-top: var(--space-3); display: flex; gap: 8px; align-items: end">
      <div class="form-group" style="flex: 1; margin: 0">
        <label class="text-xs text-upper">Chọn quà tặng</label>
        <select id="pm-gift-select" class="input select">
          <option value="">-- Chọn --</option>
          ${giftOptions}
        </select>
      </div>
      <button type="button" class="btn btn-secondary" id="pm-btn-add-gift">Thêm quà</button>
    </div>
    `
        : '<p class="text-muted text-xs" style="margin-top: var(--space-2)">Không còn quà tặng khả dụng</p>'
    }
  `;
}

// ============================================
// CATEGORIES TABLE & FORM
// ============================================

/**
 * Render categories table
 */
export function renderCategoriesTable(categories: AdminCategory[]): string {
  if (!categories || categories.length === 0) {
    return `<div class="empty-state"><p>Chưa có danh mục nào.</p></div>`;
  }

  return `
    <table class="data-table">
      <thead>
        <tr>
          <th>Tên danh mục</th>
          <th>Slug</th>
          <th>Icon</th>
          <th>Trang chủ</th>
          <th>Ưu tiên</th>
          <th>Sản phẩm</th>
          <th>Trạng thái</th>
          <th>Thao tác</th>
        </tr>
      </thead>
      <tbody>
        ${categories
          .map(
            (cat) => `
          <tr>
            <td><strong>${cat.name}</strong></td>
            <td><code>${cat.slug}</code></td>
            <td>${cat.icon_name || "-"}</td>
            <td>
              <span class="status-badge status-badge--${cat.show_on_home ? "active" : "inactive"}">
                ${cat.show_on_home ? "Có" : "Không"}
              </span>
            </td>
            <td>${cat.priority}</td>
            <td>${cat.product_count}</td>
            <td>
              <span class="status-badge status-badge--${cat.is_active ? "active" : "inactive"}">
                ${cat.is_active ? "Active" : "Inactive"}
              </span>
            </td>
            <td>
              <div class="data-table__actions">
                <button class="btn-action btn-action--edit" data-action="edit" data-id="${cat.id}">Sửa</button>
                <button class="btn-action btn-action--toggle" data-action="toggle" data-id="${cat.id}">
                  ${cat.is_active ? "Ẩn" : "Hiện"}
                </button>
                <button class="btn-action btn-action--delete" data-action="delete" data-id="${cat.id}">Xóa</button>
              </div>
            </td>
          </tr>
        `,
          )
          .join("")}
      </tbody>
    </table>
  `;
}

/**
 * Render category edit form (inside modal)
 */
export function renderCategoryEditForm(category?: AdminCategory): string {
  const isEdit = !!category;
  return `
    <form id="entity-modal-form" class="admin-form">
      <div class="form-group">
        <label for="ef-name">Tên danh mục *</label>
        <input type="text" id="ef-name" name="name" class="input" required minlength="1"
          value="${isEdit ? category.name : ""}" />
      </div>
      <div class="form-group">
        <label for="ef-slug">Slug</label>
        <input type="text" id="ef-slug" name="slug" class="input"
          value="${isEdit ? category.slug || "" : ""}" placeholder="Tự động từ tên" />
      </div>
      <div class="form-group">
        <label for="ef-icon_name">Icon name</label>
        <input type="text" id="ef-icon_name" name="icon_name" class="input"
          value="${isEdit ? category.icon_name || "" : ""}" placeholder="VD: home, phone, laptop" />
      </div>
      <div class="grid grid-2" style="gap: var(--space-3)">
        <div class="form-group">
          <label for="ef-priority">Ưu tiên (priority)</label>
          <input type="number" id="ef-priority" name="priority" class="input" min="0"
            value="${isEdit ? category.priority : 0}" />
        </div>
      </div>
      <div style="display: flex; gap: var(--space-4); margin-top: var(--space-2)">
        <label class="checkbox-label">
          <input type="checkbox" id="ef-show_on_home" name="show_on_home" ${isEdit && category.show_on_home ? "checked" : !isEdit ? "" : ""} />
          <span>Hiển thị trang chủ</span>
        </label>
        <label class="checkbox-label">
          <input type="checkbox" id="ef-is_active" name="is_active" ${!isEdit || category.is_active ? "checked" : ""} />
          <span>Active</span>
        </label>
      </div>
    </form>
  `;
}

// ============================================
// BRANDS TABLE & FORM
// ============================================

/**
 * Render brands table
 */
export function renderBrandsTable(brands: AdminBrand[]): string {
  if (!brands || brands.length === 0) {
    return `<div class="empty-state"><p>Chưa có thương hiệu nào.</p></div>`;
  }

  return `
    <table class="data-table">
      <thead>
        <tr>
          <th>Logo</th>
          <th>Tên thương hiệu</th>
          <th>Slug</th>
          <th>Nổi bật</th>
          <th>Sản phẩm</th>
          <th>Trạng thái</th>
          <th>Thao tác</th>
        </tr>
      </thead>
      <tbody>
        ${brands
          .map(
            (brand) => `
          <tr>
            <td>
              ${brand.logo_url ? `<img src="${brand.logo_url}" alt="${brand.name}" class="data-table__image" />` : "-"}
            </td>
            <td><strong>${brand.name}</strong></td>
            <td><code>${brand.slug}</code></td>
            <td>
              <span class="status-badge status-badge--${brand.featured ? "active" : "inactive"}">
                ${brand.featured ? "Có" : "Không"}
              </span>
            </td>
            <td>${brand.product_count}</td>
            <td>
              <span class="status-badge status-badge--${brand.is_active ? "active" : "inactive"}">
                ${brand.is_active ? "Active" : "Inactive"}
              </span>
            </td>
            <td>
              <div class="data-table__actions">
                <button class="btn-action btn-action--edit" data-action="edit" data-id="${brand.id}">Sửa</button>
                <button class="btn-action btn-action--toggle" data-action="toggle" data-id="${brand.id}">
                  ${brand.is_active ? "Ẩn" : "Hiện"}
                </button>
                <button class="btn-action btn-action--delete" data-action="delete" data-id="${brand.id}">Xóa</button>
              </div>
            </td>
          </tr>
        `,
          )
          .join("")}
      </tbody>
    </table>
  `;
}

/**
 * Render brand edit form (inside modal)
 */
export function renderBrandEditForm(brand?: AdminBrand): string {
  const isEdit = !!brand;
  return `
    <form id="entity-modal-form" class="admin-form">
      <div class="form-group">
        <label for="ef-name">Tên thương hiệu *</label>
        <input type="text" id="ef-name" name="name" class="input" required minlength="1"
          value="${isEdit ? brand.name : ""}" />
      </div>
      <div class="form-group">
        <label for="ef-slug">Slug</label>
        <input type="text" id="ef-slug" name="slug" class="input"
          value="${isEdit ? brand.slug || "" : ""}" placeholder="Tự động từ tên" />
      </div>
      <div class="form-group">
        <label for="ef-logo_url">Logo URL</label>
        <input type="text" id="ef-logo_url" name="logo_url" class="input"
          value="${isEdit ? brand.logo_url || "" : ""}" placeholder="https://..." />
      </div>
      <div style="display: flex; gap: var(--space-4); margin-top: var(--space-2)">
        <label class="checkbox-label">
          <input type="checkbox" id="ef-featured" name="featured" ${isEdit && brand.featured ? "checked" : ""} />
          <span>Nổi bật</span>
        </label>
        <label class="checkbox-label">
          <input type="checkbox" id="ef-is_active" name="is_active" ${!isEdit || brand.is_active ? "checked" : ""} />
          <span>Active</span>
        </label>
      </div>
    </form>
  `;
}

// ============================================
// GIFTS TABLE & FORM
// ============================================

/**
 * Render gifts management table
 */
export function renderGiftsTable(gifts: AdminGiftFull[]): string {
  if (!gifts || gifts.length === 0) {
    return `<div class="empty-state"><p>Chưa có quà tặng nào.</p></div>`;
  }

  return `
    <table class="data-table">
      <thead>
        <tr>
          <th>Tên quà tặng</th>
          <th>Loại</th>
          <th>SL tổng</th>
          <th>SL còn</th>
          <th>Ngày bắt đầu</th>
          <th>Ngày kết thúc</th>
          <th>SP gắn</th>
          <th>Trạng thái</th>
          <th>Thao tác</th>
        </tr>
      </thead>
      <tbody>
        ${gifts
          .map(
            (gift) => `
          <tr>
            <td>
              <strong>${gift.name}</strong>
              ${gift.description ? `<br><span class="text-sm text-muted">${gift.description.substring(0, 50)}${gift.description.length > 50 ? "..." : ""}</span>` : ""}
            </td>
            <td><code>${gift.gift_type}</code></td>
            <td>${gift.total_quantity ?? "-"}</td>
            <td>${gift.remaining_quantity ?? "-"}</td>
            <td>${gift.start_date ? formatDate(gift.start_date) : "-"}</td>
            <td>${gift.end_date ? formatDate(gift.end_date) : "-"}</td>
            <td>${gift.product_count}</td>
            <td>
              <span class="status-badge status-badge--${gift.is_active ? "active" : "inactive"}">
                ${gift.is_active ? "Active" : "Inactive"}
              </span>
            </td>
            <td>
              <div class="data-table__actions">
                <button class="btn-action btn-action--edit" data-action="edit" data-id="${gift.id}">Sửa</button>
                <button class="btn-action btn-action--toggle" data-action="toggle" data-id="${gift.id}">
                  ${gift.is_active ? "Ẩn" : "Hiện"}
                </button>
                <button class="btn-action btn-action--delete" data-action="delete" data-id="${gift.id}">Xóa</button>
              </div>
            </td>
          </tr>
        `,
          )
          .join("")}
      </tbody>
    </table>
  `;
}

/**
 * Render gift edit form (inside modal)
 */
export function renderGiftEditForm(gift?: AdminGiftFull): string {
  const isEdit = !!gift;
  return `
    <form id="entity-modal-form" class="admin-form">
      <div class="grid grid-2" style="gap: var(--space-4)">
        <div>
          <div class="form-group">
            <label for="ef-name">Tên quà tặng *</label>
            <input type="text" id="ef-name" name="name" class="input" required minlength="1"
              value="${isEdit ? gift.name : ""}" />
          </div>
          <div class="form-group">
            <label for="ef-description">Mô tả</label>
            <textarea id="ef-description" name="description" class="input textarea" rows="3">${isEdit ? gift.description || "" : ""}</textarea>
          </div>
          <div class="form-group">
            <label for="ef-image_url">Image URL</label>
            <input type="text" id="ef-image_url" name="image_url" class="input"
              value="${isEdit ? gift.image_url || "" : ""}" placeholder="https://..." />
          </div>
          <div class="form-group">
            <label for="ef-gift_type">Loại quà tặng</label>
            <select id="ef-gift_type" name="gift_type" class="input select">
              <option value="product" ${isEdit && gift.gift_type === "product" ? "selected" : !isEdit ? "selected" : ""}>Sản phẩm</option>
              <option value="voucher" ${isEdit && gift.gift_type === "voucher" ? "selected" : ""}>Voucher</option>
              <option value="custom" ${isEdit && gift.gift_type === "custom" ? "selected" : ""}>Tùy chỉnh</option>
            </select>
          </div>
        </div>
        <div>
          <div class="form-group">
            <label for="ef-min_order_value">Giá trị đơn tối thiểu (VND)</label>
            <input type="number" id="ef-min_order_value" name="min_order_value" class="input" min="0"
              value="${isEdit ? gift.min_order_value : 0}" />
          </div>
          <div class="grid grid-2" style="gap: var(--space-3)">
            <div class="form-group">
              <label for="ef-total_quantity">SL tổng</label>
              <input type="number" id="ef-total_quantity" name="total_quantity" class="input" min="0"
                value="${isEdit && gift.total_quantity != null ? gift.total_quantity : ""}" />
            </div>
            <div class="form-group">
              <label for="ef-max_quantity_per_order">SL tối đa/đơn</label>
              <input type="number" id="ef-max_quantity_per_order" name="max_quantity_per_order" class="input" min="1"
                value="${isEdit && gift.max_quantity_per_order != null ? gift.max_quantity_per_order : ""}" />
            </div>
          </div>
          <div class="grid grid-2" style="gap: var(--space-3)">
            <div class="form-group">
              <label for="ef-start_date">Ngày bắt đầu</label>
              <input type="date" id="ef-start_date" name="start_date" class="input"
                value="${isEdit && gift.start_date ? gift.start_date.substring(0, 10) : ""}" />
            </div>
            <div class="form-group">
              <label for="ef-end_date">Ngày kết thúc</label>
              <input type="date" id="ef-end_date" name="end_date" class="input"
                value="${isEdit && gift.end_date ? gift.end_date.substring(0, 10) : ""}" />
            </div>
          </div>
          <div style="display: flex; gap: var(--space-4); margin-top: var(--space-2)">
            <label class="checkbox-label">
              <input type="checkbox" id="ef-is_active" name="is_active" ${!isEdit || gift.is_active ? "checked" : ""} />
              <span>Active</span>
            </label>
          </div>
        </div>
      </div>
    </form>
  `;
}

// ============================================
// Exports
// ============================================

export default {
  renderAdminSidebar,
  renderStatsCards,
  renderRecentOrders,
  renderTopProducts,
  renderProductsTable,
  renderPagination,
  renderOrdersTable,
  renderOrderDetail,
  renderProductEditForm,
  renderProductImages,
  renderProductTabs,
  renderProductInfoTab,
  renderProductImagesTab,
  renderProductVariantsTab,
  renderProductGiftsTab,
  renderCategoriesTable,
  renderCategoryEditForm,
  renderBrandsTable,
  renderBrandEditForm,
  renderGiftsTable,
  renderGiftEditForm,
};
