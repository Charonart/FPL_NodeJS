/**
 * Products Controller - Logic cho trang Products
 */
declare class ProductsController {
    private gridContainer;
    private paginationContainer;
    private categoryFiltersContainer;
    private brandFiltersContainer;
    private activeFiltersContainer;
    private productCountLabel;
    private sortSelect;
    private currentParams;
    private totalPages;
    /**
     * Initialize products page
     */
    init(): Promise<void>;
    /**
     * Parse URL parameters to set initial state
     */
    private parseUrlParams;
    /**
     * Load Categories for sidebar
     */
    private loadCategories;
    /**
     * Load Brands for sidebar
     */
    private loadBrands;
    /**
     * Load Products based on currentParams
     */
    private loadProducts;
    /**
     * Render Pagination
     */
    private renderPagination;
    /**
     * Render Active Filters tags
     */
    private renderActiveFilters;
    /**
     * Update URL history
     */
    private updateUrl;
    /**
     * Setup Event Listeners
     */
    private setupEventListeners;
}
export declare const productsController: ProductsController;
export default ProductsController;
//# sourceMappingURL=ProductsController.d.ts.map