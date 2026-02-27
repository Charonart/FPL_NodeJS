/**
 * Products Controller - Logic cho Admin Products Management
 */
declare class AdminProductsController {
    private tableContainer;
    private paginationContainer;
    private searchInput;
    private currentPage;
    private totalPages;
    private searchQuery;
    /**
     * Initialize products page
     */
    init(): Promise<void>;
    /**
     * Load products with current filters
     */
    private loadProducts;
    /**
     * Setup event listeners
     */
    private setupEventListeners;
    /**
     * Handle table row actions
     */
    private handleAction;
    /**
     * Toggle product active status
     */
    private toggleProductStatus;
    /**
     * Delete product
     */
    private deleteProduct;
}
export declare const adminProductsController: AdminProductsController;
export default AdminProductsController;
//# sourceMappingURL=ProductsController.d.ts.map