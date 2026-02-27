/**
 * Product Edit Controller - Logic cho Add/Edit Product
 */
declare class ProductEditController {
    private form;
    private productId;
    private isEditMode;
    /**
     * Initialize product edit page
     */
    init(): Promise<void>;
    /**
     * Load product images
     */
    private loadImages;
    /**
     * Render images list
     */
    private renderImages;
    /**
     * Add new image
     */
    private handleAddImage;
    /**
     * Delete image
     */
    private handleDeleteImage;
    /**
     * Load category and brand dropdowns
     */
    private loadDropdowns;
    /**
     * Load product data for editing
     */
    private loadProduct;
    /**
     * Populate form with product data
     */
    private populateForm;
    /**
     * Setup event listeners
     */
    private setupEventListeners;
    /**
     * Handle form submit
     */
    private handleSubmit;
}
export declare const productEditController: ProductEditController;
export default ProductEditController;
//# sourceMappingURL=ProductEditController.d.ts.map