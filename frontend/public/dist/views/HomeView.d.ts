/**
 * Home View - Render homepage sections
 */
import type { Banner } from "../models/Banner.js";
import type { Category } from "../models/Category.js";
import type { Brand } from "../models/Brand.js";
import type { Product } from "../models/Product.js";
/**
 * Render hero banner section
 */
export declare function renderHeroBanner(banners: Banner[]): string;
/**
 * Render category grid
 */
export declare function renderCategoryGrid(categories: Category[]): string;
/**
 * Render featured products section
 */
export declare function renderFeaturedProducts(products: Product[]): string;
/**
 * Render new products section
 */
export declare function renderNewProducts(products: Product[]): string;
/**
 * Render brand showcase
 */
export declare function renderBrandShowcase(brands: Brand[]): string;
declare const _default: {
    renderHeroBanner: typeof renderHeroBanner;
    renderCategoryGrid: typeof renderCategoryGrid;
    renderFeaturedProducts: typeof renderFeaturedProducts;
    renderNewProducts: typeof renderNewProducts;
    renderBrandShowcase: typeof renderBrandShowcase;
};
export default _default;
//# sourceMappingURL=HomeView.d.ts.map