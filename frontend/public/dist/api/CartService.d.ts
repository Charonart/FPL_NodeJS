/**
 * Cart Service - Manage Shopping Cart via API
 */
import type { CartItem } from "../models/Cart.js";
export declare class CartService {
    private static items;
    private static isLoading;
    /**
     * Load cart from the backend API
     */
    static loadCart(): Promise<void>;
    /**
     * Get all items from local cache
     */
    static getItems(): CartItem[];
    /**
     * Add item to cart
     */
    static addItem(item: CartItem): Promise<void>;
    /**
     * Update item quantity
     */
    static updateQuantity(productId: string, quantity: number): Promise<void>;
    /**
     * Remove item from cart
     */
    static removeItem(productId: string): Promise<void>;
    /**
     * Clear cart
     */
    static clear(): Promise<void>;
    /**
     * Get total item count
     */
    static getCount(): number;
    /**
     * Get total price
     */
    static getTotal(): number;
    /**
     * Dispatch event for UI updates
     */
    private static notifyListeners;
}
//# sourceMappingURL=CartService.d.ts.map