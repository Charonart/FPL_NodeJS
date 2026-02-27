/**
 * Category Service - API calls cho Categories
 */
import type { Category } from '../models/Category.js';
export declare const CategoryService: {
    /**
     * Get all categories
     */
    getAll(): Promise<Category[]>;
    /**
     * Get categories shown on homepage
     */
    getHomeCategories(): Promise<Category[]>;
    /**
     * Get category by slug
     */
    getBySlug(slug: string): Promise<Category>;
};
export default CategoryService;
//# sourceMappingURL=CategoryService.d.ts.map