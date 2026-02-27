/**
 * Products Controller - Logic cho Admin Products Management
 */
import { AdminService } from '../../api/AdminService.js';
import { renderAdminSidebar, renderProductsTable, renderPagination } from '../../views/admin/DashboardView.js';
class AdminProductsController {
    constructor() {
        this.tableContainer = null;
        this.paginationContainer = null;
        this.searchInput = null;
        this.currentPage = 1;
        this.totalPages = 1;
        this.searchQuery = '';
    }
    /**
     * Initialize products page
     */
    async init() {
        console.log('[AdminProductsController] Initializing...');
        // Render sidebar
        const sidebarContainer = document.getElementById('admin-sidebar');
        if (sidebarContainer) {
            sidebarContainer.innerHTML = renderAdminSidebar('products');
        }
        // Get containers
        this.tableContainer = document.getElementById('products-table');
        this.paginationContainer = document.getElementById('products-pagination');
        this.searchInput = document.getElementById('search-input');
        // Load products
        await this.loadProducts();
        // Setup event listeners
        this.setupEventListeners();
        console.log('[AdminProductsController] Initialized successfully');
    }
    /**
     * Load products with current filters
     */
    async loadProducts() {
        try {
            const params = {
                page: this.currentPage,
                limit: 10,
            };
            if (this.searchQuery) {
                params.q = this.searchQuery;
            }
            const result = await AdminService.getProducts(params);
            // Handle different API response structures
            const data = result;
            const products = (data?.products || data?.data?.products || []);
            const pagination = (data?.pagination || data?.data?.pagination || { totalPages: 1 });
            if (this.tableContainer) {
                this.tableContainer.innerHTML = renderProductsTable(products);
            }
            this.totalPages = pagination.totalPages || 1;
            if (this.paginationContainer && this.totalPages > 1) {
                this.paginationContainer.innerHTML = renderPagination(this.currentPage, this.totalPages);
            }
        }
        catch (error) {
            console.error('[AdminProductsController] Error loading products:', error);
            if (this.tableContainer) {
                this.tableContainer.innerHTML = `<p class="text-muted">Không thể tải danh sách sản phẩm. Vui lòng đăng nhập với tài khoản admin.</p>`;
            }
        }
    }
    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Search form
        const searchForm = document.getElementById('search-form');
        if (searchForm) {
            searchForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.searchQuery = this.searchInput?.value.trim() || '';
                this.currentPage = 1;
                this.loadProducts();
            });
        }
        // Pagination clicks
        document.addEventListener('click', (e) => {
            const target = e.target;
            const pageBtn = target.closest('[data-page]');
            if (pageBtn) {
                const page = parseInt(pageBtn.getAttribute('data-page') || '1');
                if (page >= 1 && page <= this.totalPages) {
                    this.currentPage = page;
                    this.loadProducts();
                }
            }
        });
        // Table actions (edit, toggle)
        document.addEventListener('click', (e) => {
            const target = e.target;
            const actionBtn = target.closest('[data-action]');
            if (actionBtn) {
                const action = actionBtn.getAttribute('data-action');
                const productId = actionBtn.getAttribute('data-id');
                if (action && productId) {
                    this.handleAction(action, productId);
                }
            }
        });
        // Logout button
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.removeItem('auth_token');
                window.location.href = '/auth.html';
            });
        }
    }
    /**
     * Handle table row actions
     */
    async handleAction(action, productId) {
        switch (action) {
            case 'edit':
                window.location.href = `/admin/product-edit.html?id=${productId}`;
                break;
            case 'toggle':
                await this.toggleProductStatus(productId);
                break;
            case 'delete':
                if (confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
                    await this.deleteProduct(productId);
                }
                break;
        }
    }
    /**
     * Toggle product active status
     */
    async toggleProductStatus(productId) {
        try {
            // Find current status from table
            const row = document.querySelector(`tr[data-product-id="${productId}"]`);
            const badge = row?.querySelector('.status-badge');
            const isActive = badge?.classList.contains('status-badge--active');
            await AdminService.toggleProductStatus(productId, !isActive);
            await this.loadProducts(); // Reload table
        }
        catch (error) {
            console.error('[AdminProductsController] Error toggling status:', error);
            alert('Có lỗi xảy ra khi cập nhật trạng thái.');
        }
    }
    /**
     * Delete product
     */
    async deleteProduct(productId) {
        try {
            await AdminService.deleteProduct(productId);
            await this.loadProducts();
        }
        catch (error) {
            console.error('[AdminProductsController] Error deleting product:', error);
            alert('Có lỗi xảy ra khi xóa sản phẩm.');
        }
    }
}
export const adminProductsController = new AdminProductsController();
export default AdminProductsController;
//# sourceMappingURL=ProductsController.js.map