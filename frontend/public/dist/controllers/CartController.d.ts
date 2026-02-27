/**
 * Cart Controller - Logic for Shopping Cart Page
 */
declare class CartController {
    private container;
    init(): Promise<void>;
    /**
     * Render cart items and summary
     */
    private renderCart;
    /**
     * Render single item row
     */
    private renderItemRow;
    /**
     * Setup event listeners
     */
    private setupEventListeners;
    /**
     * Initialize Global Cart Interaction (Add to Cart from any page)
     */
    initGlobal(): void;
    /**
     * Handle Add to Cart (Global)
     */
    private handleAddToCart;
}
export declare const cartController: CartController;
export {};
//# sourceMappingURL=CartController.d.ts.map