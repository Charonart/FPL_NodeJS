/**
 * Admin Dashboard View - Render admin dashboard components
 */
import { formatPrice, formatDate } from '../../utils/FormatHelper.js';
import { getProductImage } from '../../utils/ImageHelper.js';
/**
 * Render sidebar navigation
 */
export function renderAdminSidebar(activePage = 'dashboard') {
    const navItems = [
        { id: 'dashboard', icon: 'grid', label: 'Dashboard', href: '/admin/index.html' },
        { id: 'products', icon: 'package', label: 'Sản phẩm', href: '/admin/products.html' },
        { id: 'orders', icon: 'shopping-cart', label: 'Đơn hàng', href: '/admin/orders.html' },
        { id: 'categories', icon: 'folder', label: 'Danh mục', href: '/admin/categories.html' },
        { id: 'brands', icon: 'tag', label: 'Thương hiệu', href: '/admin/brands.html' },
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
          ${navItems.map(item => `
            <a href="${item.href}" class="admin-nav__link ${activePage === item.id ? 'active' : ''}">
              ${getIcon(item.icon)}
              ${item.label}
            </a>
          `).join('')}
        </div>
        
        <div class="admin-nav__section">
          <div class="admin-nav__title">Khác</div>
          <a href="/" class="admin-nav__link" target="_blank">
            ${getIcon('external-link')}
            Xem Website
          </a>
          <a href="#" class="admin-nav__link" id="logout-btn">
            ${getIcon('log-out')}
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
export function renderStatsCards(stats) {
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
export function renderRecentOrders(orders) {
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
        ${orders.map(order => `
          <tr>
            <td><code>${order.id.slice(0, 8)}...</code></td>
            <td>${order.user_name}</td>
            <td>${formatPrice(order.total_amount)}</td>
            <td><span class="status-badge status-badge--${getStatusClass(order.status)}">${order.status}</span></td>
            <td>${formatDate(order.created_at)}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}
/**
 * Render top products
 */
export function renderTopProducts(products) {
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
        ${products.map(product => `
          <tr>
            <td>${product.name}</td>
            <td>${product.sold_count}</td>
            <td>${formatPrice(product.revenue)}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}
/**
 * Render products table (admin)
 */
export function renderProductsTable(products) {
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
        ${products.map(product => `
          <tr data-product-id="${product.id}">
            <td>
              <img src="${getProductImage(product)}" alt="${product.name}" class="data-table__image" />
            </td>
            <td>
              <strong>${product.name}</strong>
              ${product.brand ? `<br><span class="text-sm text-muted">${product.brand.name}</span>` : ''}
            </td>
            <td><code>${product.sku || '-'}</code></td>
            <td>
              ${formatPrice(product.price)}
              ${product.original_price ? `<br><span class="price-original">${formatPrice(product.original_price)}</span>` : ''}
            </td>
            <td>${product.category?.name || '-'}</td>
            <td>
              <span class="status-badge status-badge--${product.is_active ? 'active' : 'inactive'}">
                ${product.is_active ? 'Active' : 'Inactive'}
              </span>
            </td>
            <td>${product.sold_count}</td>
            <td>
              <div class="data-table__actions">
                <button class="btn btn-sm btn-secondary" data-action="edit" data-id="${product.id}">Sửa</button>
                <button class="btn btn-sm btn-secondary" data-action="toggle" data-id="${product.id}">
                  ${product.is_active ? 'Ẩn' : 'Hiện'}
                </button>
              </div>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}
/**
 * Render pagination
 */
export function renderPagination(current, total) {
    const pages = [];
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
      <button class="pagination__btn" data-page="${current - 1}" ${current === 1 ? 'disabled' : ''}>
        ← Trước
      </button>
      ${pages.map(page => `
        <button class="pagination__btn ${page === current ? 'active' : ''}" data-page="${page}">
          ${page}
        </button>
      `).join('')}
      <button class="pagination__btn" data-page="${current + 1}" ${current === total ? 'disabled' : ''}>
        Sau →
      </button>
    </div>
  `;
}
// Helper: Get icon SVG
function getIcon(name) {
    const icons = {
        grid: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
        package: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16.5 9.4l-9-5.19M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
        'shopping-cart': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>',
        folder: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>',
        tag: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>',
        'external-link': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
        'log-out': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
    };
    return icons[name] || '';
}
// Helper: Get status class
function getStatusClass(status) {
    const statusMap = {
        pending: 'pending',
        processing: 'pending',
        completed: 'completed',
        cancelled: 'inactive',
        active: 'active',
        inactive: 'inactive',
    };
    return statusMap[status.toLowerCase()] || 'pending';
}
export default {
    renderAdminSidebar,
    renderStatsCards,
    renderRecentOrders,
    renderTopProducts,
    renderProductsTable,
    renderPagination,
};
//# sourceMappingURL=DashboardView.js.map