/**
 * Home Controller - Logic cho Homepage
 */
import { BannerService } from '../api/BannerService.js';
import { CategoryService } from '../api/CategoryService.js';
import { ProductService } from '../api/ProductService.js';
import { BrandService } from '../api/BrandService.js';
import { renderHeroBanner, renderCategoryGrid, renderFeaturedProducts, renderNewProducts, renderBrandShowcase } from '../views/HomeView.js';
class HomeController {
    constructor() {
        this.heroContainer = null;
        this.categoriesContainer = null;
        this.featuredContainer = null;
        this.newProductsContainer = null;
        this.brandsContainer = null;
    }
    /**
     * Initialize homepage
     */
    async init() {
        console.log('[HomeController] Initializing...');
        // Get containers
        this.heroContainer = document.getElementById('hero-section');
        this.categoriesContainer = document.getElementById('categories-section');
        this.featuredContainer = document.getElementById('featured-section');
        this.newProductsContainer = document.getElementById('new-products-section');
        this.brandsContainer = document.getElementById('brands-section');
        // Load all sections in parallel
        await Promise.all([
            this.loadHero(),
            this.loadCategories(),
            this.loadFeaturedProducts(),
            this.loadNewProducts(),
            this.loadBrands(),
        ]);
        // Setup event listeners
        this.setupEventListeners();
        console.log('[HomeController] Initialized successfully');
    }
    /**
     * Load hero banner
     */
    async loadHero() {
        try {
            const banners = await BannerService.getHeroBanners();
            if (this.heroContainer) {
                this.heroContainer.innerHTML = renderHeroBanner(banners);
            }
        }
        catch (error) {
            console.error('[HomeController] Error loading hero:', error);
            if (this.heroContainer) {
                this.heroContainer.innerHTML = renderHeroBanner([]);
            }
        }
    }
    /**
     * Load categories
     */
    async loadCategories() {
        try {
            const categories = await CategoryService.getHomeCategories();
            if (this.categoriesContainer) {
                this.categoriesContainer.innerHTML = renderCategoryGrid(categories);
            }
        }
        catch (error) {
            console.error('[HomeController] Error loading categories:', error);
        }
    }
    /**
     * Load featured products
     */
    async loadFeaturedProducts() {
        try {
            const products = await ProductService.getFeatured(8);
            if (this.featuredContainer) {
                this.featuredContainer.innerHTML = renderFeaturedProducts(products);
            }
        }
        catch (error) {
            console.error('[HomeController] Error loading featured products:', error);
        }
    }
    /**
     * Load new products
     */
    async loadNewProducts() {
        try {
            const products = await ProductService.getNew(8);
            if (this.newProductsContainer) {
                this.newProductsContainer.innerHTML = renderNewProducts(products);
            }
        }
        catch (error) {
            console.error('[HomeController] Error loading new products:', error);
        }
    }
    /**
     * Load brands
     */
    async loadBrands() {
        try {
            const brands = await BrandService.getFeatured();
            if (this.brandsContainer) {
                this.brandsContainer.innerHTML = renderBrandShowcase(brands);
            }
        }
        catch (error) {
            console.error('[HomeController] Error loading brands:', error);
        }
    }
    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Add to cart buttons
        document.addEventListener('click', (e) => {
            const target = e.target;
            const addToCartBtn = target.closest('[data-action="add-to-cart"]');
            if (addToCartBtn) {
                e.preventDefault();
                const productId = addToCartBtn.getAttribute('data-product-id');
                if (productId) {
                    this.handleAddToCart(productId);
                }
            }
        });
    }
    /**
     * Handle add to cart
     */
    handleAddToCart(productId) {
        console.log('[HomeController] Add to cart:', productId);
        // TODO: Implement cart logic
        alert('Đã thêm vào giỏ hàng!');
    }
}
// Export singleton
export const homeController = new HomeController();
export default HomeController;
//# sourceMappingURL=HomeController.js.map