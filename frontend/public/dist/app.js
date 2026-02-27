/**
 * App Entry Point - Initialize controllers based on current page
 */
import { homeController } from "./controllers/HomeController.js";
import { headerController } from "./controllers/HeaderController.js";
import { productsController } from "./controllers/ProductsController.js";
// Initialize app when DOM is ready
document.addEventListener("DOMContentLoaded", async () => {
    console.log("[App] Initializing...");
    try {
        // Load global cart state first so header badge and checkout have access to real data
        const { CartService } = await import("./api/CartService.js");
        await CartService.loadCart();
    }
    catch (error) {
        console.error("[App] Failed to load cart globally:", error);
    }
    // Init Header
    await headerController.init();
    // Get current page from URL
    const path = window.location.pathname;
    try {
        // Route to appropriate controller
        if (path === "/" ||
            path === "/index.html" ||
            path.endsWith("/public/") ||
            path.endsWith("/public/index.html")) {
            await homeController.init();
        }
        else if (path.includes("/products.html")) {
            await productsController.init();
        }
        else if (path.includes("/cart.html")) {
            const { headerController } = await import("./controllers/HeaderController.js");
            await headerController.init();
            const { cartController } = await import("./controllers/CartController.js");
            await cartController.init();
        }
        else if (path.includes("/product-detail.html")) {
            const { productDetailController } = await import("./controllers/ProductDetailController.js");
            await productDetailController.init();
        }
        else if (path.includes("/profile.html")) {
            const { profileController } = await import("./controllers/ProfileController.js");
            await profileController.init();
        }
        else if (path.includes("/checkout.html")) {
            const { checkoutController } = await import("./controllers/CheckoutController.js");
            await checkoutController.init();
        }
        // Setup global handlers
        setupGlobalHandlers();
        console.log("[App] Initialized successfully");
    }
    catch (error) {
        console.error("[App] Initialization error:", error);
    }
});
/**
 * Setup global event handlers
 */
function setupGlobalHandlers() {
    // Search toggle
    const searchToggle = document.getElementById("search-toggle");
    const searchOverlay = document.getElementById("search-overlay");
    const searchClose = document.getElementById("search-close");
    const searchInput = document.getElementById("search-input");
    const searchForm = document.getElementById("search-form");
    if (searchToggle && searchOverlay) {
        searchToggle.addEventListener("click", () => {
            searchOverlay.classList.add("active");
            searchInput?.focus();
        });
    }
    if (searchClose && searchOverlay) {
        searchClose.addEventListener("click", () => {
            searchOverlay.classList.remove("active");
        });
    }
    // Close search on Escape
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && searchOverlay?.classList.contains("active")) {
            searchOverlay.classList.remove("active");
        }
    });
    // Search form submit
    if (searchForm) {
        searchForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const query = searchInput?.value.trim();
            if (query) {
                window.location.href = `/products.html?q=${encodeURIComponent(query)}`;
            }
        });
    }
    // Create Global Cart Handler
    import("./controllers/CartController.js").then(({ cartController }) => {
        cartController.initGlobal();
    });
}
//# sourceMappingURL=app.js.map