/**
 * Category Service - API calls cho Categories
 */
import { apiClient } from './ApiClient.js';
export const CategoryService = {
    /**
     * Get all categories
     */
    async getAll() {
        const response = await apiClient.get('/categories');
        return response.data;
    },
    /**
     * Get categories shown on homepage
     */
    async getHomeCategories() {
        const response = await apiClient.get('/categories', {
            home_only: true,
        });
        return response.data;
    },
    /**
     * Get category by slug
     */
    async getBySlug(slug) {
        const response = await apiClient.get(`/categories/${slug}`);
        return response.data;
    },
};
export default CategoryService;
//# sourceMappingURL=CategoryService.js.map