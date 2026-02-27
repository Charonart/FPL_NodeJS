/**
 * App Entry Point - Initialize controllers based on current page
 */
import { homeController } from './controllers/HomeController.js';
// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', async () => {
    console.log('[App] Initializing...');
    // Get current page from URL
    const path = window.location.pathname;
    try {
        // Route to appropriate controller
        if (path === '/' || path === '/index.html' || path.endsWith('/public/') || path.endsWith('/public/index.html')) {
            await homeController.init();
        }
        // Add other page controllers here as they are implemented
        // else if (path === '/products.html') {
        //   await productsController.init();
        // }
        // Setup global handlers
        setupGlobalHandlers();
        console.log('[App] Initialized successfully');
    }
    catch (error) {
        console.error('[App] Initialization error:', error);
    }
});
/**
 * Setup global event handlers
 */
function setupGlobalHandlers() {
    // Search toggle
    const searchToggle = document.getElementById('search-toggle');
    const searchOverlay = document.getElementById('search-overlay');
    const searchClose = document.getElementById('search-close');
    const searchInput = document.getElementById('search-input');
    const searchForm = document.getElementById('search-form');
    if (searchToggle && searchOverlay) {
        searchToggle.addEventListener('click', () => {
            searchOverlay.classList.add('active');
            searchInput?.focus();
        });
    }
    if (searchClose && searchOverlay) {
        searchClose.addEventListener('click', () => {
            searchOverlay.classList.remove('active');
        });
    }
    // Close search on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && searchOverlay?.classList.contains('active')) {
            searchOverlay.classList.remove('active');
        }
    });
    // Search form submit
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const query = searchInput?.value.trim();
            if (query) {
                window.location.href = `/products.html?q=${encodeURIComponent(query)}`;
            }
        });
    }
    // Update cart count from localStorage
    updateCartCount();
}
/**
 * Update cart count in header
 */
function updateCartCount() {
    const cartCountEl = document.getElementById('cart-count');
    if (cartCountEl) {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountEl.textContent = String(count);
        cartCountEl.setAttribute('data-count', String(count));
    }
}
// Export for global access
window.updateCartCount = updateCartCount;
//# sourceMappingURL=app.js.map