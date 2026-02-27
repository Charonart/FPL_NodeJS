/**
 * Cart Service - Manage Shopping Cart via API
 */
import { apiClient } from "./ApiClient.js";
import { AuthService } from "./AuthService.js";
export class CartService {
    /**
     * Load cart from the backend API
     */
    static async loadCart() {
        if (!AuthService.isLoggedIn()) {
            this.items = [];
            this.notifyListeners();
            return;
        }
        if (this.isLoading)
            return;
        this.isLoading = true;
        try {
            const response = await apiClient.get("/cart");
            this.items = response.data || [];
            this.notifyListeners();
        }
        catch (error) {
            console.error("Error loading cart from API:", error);
        }
        finally {
            this.isLoading = false;
        }
    }
    /**
     * Get all items from local cache
     */
    static getItems() {
        return this.items;
    }
    /**
     * Add item to cart
     */
    static async addItem(item) {
        if (!AuthService.isLoggedIn()) {
            alert("Vui lòng đăng nhập để thêm vào giỏ hàng!");
            window.location.href =
                "/auth.html?redirect=" + encodeURIComponent(window.location.pathname);
            return;
        }
        try {
            await apiClient.post("/cart", {
                productId: item.productId,
                quantity: item.quantity,
            });
            await this.loadCart();
        }
        catch (error) {
            console.error("Error adding item to cart:", error);
        }
    }
    /**
     * Update item quantity
     */
    static async updateQuantity(productId, quantity) {
        if (!AuthService.isLoggedIn())
            return;
        if (quantity <= 0) {
            await this.removeItem(productId);
            return;
        }
        try {
            await apiClient.put("/cart", { productId, quantity });
            await this.loadCart();
        }
        catch (error) {
            console.error("Error updating cart quantity:", error);
        }
    }
    /**
     * Remove item from cart
     */
    static async removeItem(productId) {
        if (!AuthService.isLoggedIn())
            return;
        try {
            await apiClient.delete(`/cart/${productId}`);
            await this.loadCart();
        }
        catch (error) {
            console.error("Error removing cart item:", error);
        }
    }
    /**
     * Clear cart
     */
    static async clear() {
        if (!AuthService.isLoggedIn())
            return;
        try {
            await apiClient.delete("/cart");
            await this.loadCart();
        }
        catch (error) {
            console.error("Error clearing cart:", error);
        }
    }
    /**
     * Get total item count
     */
    static getCount() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }
    /**
     * Get total price
     */
    static getTotal() {
        return this.items.reduce((total, item) => total + item.price * item.quantity, 0);
    }
    /**
     * Dispatch event for UI updates
     */
    static notifyListeners() {
        window.dispatchEvent(new Event("cart-change"));
    }
}
CartService.items = [];
CartService.isLoading = false;
//# sourceMappingURL=CartService.js.map