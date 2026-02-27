/**
 * Home Controller - Logic cho Homepage
 */

import { BannerService } from "../api/BannerService.js";
import { CategoryService } from "../api/CategoryService.js";
import { ProductService } from "../api/ProductService.js";
import { BrandService } from "../api/BrandService.js";
import {
  renderHeroBanner,
  renderCategoryGrid,
  renderFeaturedProducts,
  renderNewProducts,
  renderBrandShowcase,
} from "../views/HomeView.js";

class HomeController {
  private heroContainer: HTMLElement | null = null;
  private categoriesContainer: HTMLElement | null = null;
  private featuredContainer: HTMLElement | null = null;
  private newProductsContainer: HTMLElement | null = null;
  private brandsContainer: HTMLElement | null = null;

  /**
   * Initialize homepage
   */
  async init(): Promise<void> {
    console.log("[HomeController] Initializing...");

    // Get containers
    this.heroContainer = document.getElementById("hero-section");
    this.categoriesContainer = document.getElementById("categories-section");
    this.featuredContainer = document.getElementById("featured-section");
    this.newProductsContainer = document.getElementById("new-products-section");
    this.brandsContainer = document.getElementById("brands-section");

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

    console.log("[HomeController] Initialized successfully");
  }

  /**
   * Load hero banner
   */
  private async loadHero(): Promise<void> {
    try {
      const banners = await BannerService.getHeroBanners();
      if (this.heroContainer) {
        this.heroContainer.innerHTML = renderHeroBanner(banners);
      }
    } catch (error) {
      console.error("[HomeController] Error loading hero:", error);
      if (this.heroContainer) {
        this.heroContainer.innerHTML = renderHeroBanner([]);
      }
    }
  }

  /**
   * Load categories
   */
  private async loadCategories(): Promise<void> {
    try {
      const categories = await CategoryService.getHomeCategories();
      if (this.categoriesContainer) {
        this.categoriesContainer.innerHTML = renderCategoryGrid(categories);
      }
    } catch (error) {
      console.error("[HomeController] Error loading categories:", error);
    }
  }

  /**
   * Load featured products
   */
  private async loadFeaturedProducts(): Promise<void> {
    try {
      const products = await ProductService.getFeatured(8);
      if (this.featuredContainer) {
        this.featuredContainer.innerHTML = renderFeaturedProducts(products);
      }
    } catch (error) {
      console.error("[HomeController] Error loading featured products:", error);
    }
  }

  /**
   * Load new products
   */
  private async loadNewProducts(): Promise<void> {
    try {
      const products = await ProductService.getNew(8);
      if (this.newProductsContainer) {
        this.newProductsContainer.innerHTML = renderNewProducts(products);
      }
    } catch (error) {
      console.error("[HomeController] Error loading new products:", error);
    }
  }

  /**
   * Load brands
   */
  private async loadBrands(): Promise<void> {
    try {
      const brands = await BrandService.getFeatured();
      if (this.brandsContainer) {
        this.brandsContainer.innerHTML = renderBrandShowcase(brands);
      }
    } catch (error) {
      console.error("[HomeController] Error loading brands:", error);
    }
  }

  /**
   * Setup event listeners
   */
  private setupEventListeners(): void {}

  /**
   * Handle add to cart
   */
}

// Export singleton
export const homeController = new HomeController();
export default HomeController;
