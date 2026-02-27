/**
 * Checkout Controller — Logic for Checkout Page
 */
declare class CheckoutController {
    /**
     * Initialize checkout page
     */
    init(): Promise<void>;
    /**
     * Setup payment method toggle
     */
    private setupPaymentToggle;
    /**
     * Setup place order button
     */
    private setupPlaceOrder;
    /**
     * Validate form and place order
     */
    private placeOrder;
}
export declare const checkoutController: CheckoutController;
export {};
//# sourceMappingURL=CheckoutController.d.ts.map