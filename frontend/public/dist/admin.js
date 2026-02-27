/**
 * Admin Entry Point - Initialize admin controllers based on current page
 */
import { dashboardController } from "./controllers/admin/DashboardController.js";
import { adminProductsController } from "./controllers/admin/ProductsController.js";
import { ordersController } from "./controllers/admin/OrdersController.js";
import { productEditController } from "./controllers/admin/ProductEditController.js";
import { categoriesController } from "./controllers/admin/CategoriesController.js";
import { brandsController } from "./controllers/admin/BrandsController.js";
import { giftsController } from "./controllers/admin/GiftsController.js";
// Initialize app when DOM is ready
document.addEventListener("DOMContentLoaded", async () => {
    console.log("[Admin] Initializing...");
    // Check authentication
    const token = localStorage.getItem("auth_token");
    if (!token) {
        console.warn("[Admin] No auth token, redirecting to login...");
        window.location.href = "/auth.html";
        return;
    }
    // Get current page from URL
    const path = window.location.pathname;
    try {
        // Route to appropriate controller
        if (path.includes("/admin/index.html") ||
            path.endsWith("/admin/") ||
            path.endsWith("/admin")) {
            await dashboardController.init();
        }
        else if (path.includes("/admin/products.html")) {
            await adminProductsController.init();
        }
        else if (path.includes("/admin/product-edit.html")) {
            await productEditController.init();
        }
        else if (path.includes("/admin/orders.html")) {
            await ordersController.init();
        }
        else if (path.includes("/admin/categories.html")) {
            await categoriesController.init();
        }
        else if (path.includes("/admin/brands.html")) {
            await brandsController.init();
        }
        else if (path.includes("/admin/gifts.html")) {
            await giftsController.init();
        }
        console.log("[Admin] Initialized successfully");
    }
    catch (error) {
        console.error("[Admin] Initialization error:", error);
    }
});
//# sourceMappingURL=admin.js.map