/**
 * Admin Entry Point - Initialize admin controllers based on current page
 */
import { dashboardController } from './controllers/admin/DashboardController.js';
import { adminProductsController } from './controllers/admin/ProductsController.js';
// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', async () => {
    console.log('[Admin] Initializing...');
    // Check authentication
    const token = localStorage.getItem('auth_token');
    if (!token) {
        console.warn('[Admin] No auth token, redirecting to login...');
        // For development, we'll allow access. In production, redirect:
        // window.location.href = '/auth.html';
    }
    // Get current page from URL
    const path = window.location.pathname;
    try {
        // Route to appropriate controller
        if (path.includes('/admin/index.html') || path.endsWith('/admin/') || path.endsWith('/admin')) {
            await dashboardController.init();
        }
        else if (path.includes('/admin/products.html')) {
            await adminProductsController.init();
        }
        // Add other admin page controllers here
        // else if (path.includes('/admin/orders.html')) {
        //   await ordersController.init();
        // }
        console.log('[Admin] Initialized successfully');
    }
    catch (error) {
        console.error('[Admin] Initialization error:', error);
    }
});
//# sourceMappingURL=admin.js.map