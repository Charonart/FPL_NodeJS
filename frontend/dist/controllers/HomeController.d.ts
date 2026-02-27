/**
 * Home Controller - Logic cho Homepage
 */
declare class HomeController {
    private heroContainer;
    private categoriesContainer;
    private featuredContainer;
    private newProductsContainer;
    private brandsContainer;
    /**
     * Initialize homepage
     */
    init(): Promise<void>;
    /**
     * Load hero banner
     */
    private loadHero;
    /**
     * Load categories
     */
    private loadCategories;
    /**
     * Load featured products
     */
    private loadFeaturedProducts;
    /**
     * Load new products
     */
    private loadNewProducts;
    /**
     * Load brands
     */
    private loadBrands;
    /**
     * Setup event listeners
     */
    private setupEventListeners;
    /**
     * Handle add to cart
     */
    private handleAddToCart;
}
export declare const homeController: HomeController;
export default HomeController;
//# sourceMappingURL=HomeController.d.ts.map