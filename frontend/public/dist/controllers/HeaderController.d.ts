/**
 * Header Controller - Logic cho Header Component
 */
declare class HeaderController {
    private container;
    private user;
    /**
     * Initialize header
     */
    init(): Promise<void>;
    /**
     * Render header
     */
    render(): void;
    /**
     * Update cart badge count
     */
    private updateCartBadge;
    /**
     * Setup event listeners
     */
    setupEventListeners(): void;
}
export declare const headerController: HeaderController;
export default HeaderController;
//# sourceMappingURL=HeaderController.d.ts.map