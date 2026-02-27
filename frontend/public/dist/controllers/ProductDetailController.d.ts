/**
 * Product Detail Controller — Logic for Product Detail Page
 */
declare class ProductDetailController {
    private product;
    private quantity;
    /**
     * Initialize product detail page
     */
    init(): Promise<void>;
    /**
     * Render error state
     */
    private renderError;
    /**
     * Setup image gallery interaction
     */
    private setupGallery;
    /**
     * Setup quantity controls
     */
    private setupQuantity;
    /**
     * Setup description/specs tabs
     */
    private setupTabs;
    /**
     * Setup variant selection
     */
    private setupVariants;
    /**
     * Load related products
     */
    private loadRelatedProducts;
}
export declare const productDetailController: ProductDetailController;
export {};
//# sourceMappingURL=ProductDetailController.d.ts.map