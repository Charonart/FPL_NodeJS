/**
 * Header Controller - Logic cho Header Component
 */
import { AuthService } from "../api/AuthService.js";
import { CartService } from "../api/CartService.js";
import { renderHeader } from "../views/components/HeaderView.js";
class HeaderController {
    constructor() {
        this.container = null;
        this.user = null;
    }
    /**
     * Initialize header
     */
    async init() {
        this.container = document.getElementById("header-container");
        if (!this.container)
            return;
        // Check auth state
        if (AuthService.isLoggedIn()) {
            try {
                this.user = await AuthService.getMe();
            }
            catch (error) {
                console.error("[HeaderController] Error fetching user:", error);
                localStorage.removeItem("auth_token");
            }
        }
        // Render logic
        this.render();
        // Initial badge update
        this.updateCartBadge();
        // Listen for Cart events
        window.addEventListener("cart-change", () => this.updateCartBadge());
        // Events
        this.setupEventListeners();
    }
    /**
     * Render header
     */
    render() {
        if (this.container) {
            this.container.innerHTML = renderHeader(this.user);
        }
    }
    /**
     * Update cart badge count
     */
    updateCartBadge() {
        try {
            const count = CartService.getCount();
            const badge = document.getElementById("cart-count");
            if (badge) {
                badge.textContent = count.toString();
                // Optional: Toggle visibility if count > 0, depending on design
                if (count > 0) {
                    badge.style.display = "grid"; // Assuming .cart-count has updated CSS or existing one
                }
                else {
                    badge.textContent = "0";
                }
            }
        }
        catch (error) {
            console.error("Error updating cart badge", error);
        }
    }
    /**
     * Setup event listeners
     */
    setupEventListeners() {
        const logoutBtn = document.getElementById("logout-btn");
        if (logoutBtn) {
            logoutBtn.addEventListener("click", () => {
                AuthService.logout();
            });
        }
    }
}
export const headerController = new HeaderController();
export default HeaderController;
//# sourceMappingURL=HeaderController.js.map