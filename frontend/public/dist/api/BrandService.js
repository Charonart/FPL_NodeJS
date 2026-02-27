/**
 * Brand Service - API calls cho Brands
 */
import { apiClient } from './ApiClient.js';
export const BrandService = {
    /**
     * Get all brands
     */
    async getAll() {
        const response = await apiClient.get('/brands');
        return response.data;
    },
    /**
     * Get featured brands
     */
    async getFeatured() {
        const response = await apiClient.get('/brands', {
            featured: true,
        });
        return response.data;
    },
    /**
     * Get brand by slug
     */
    async getBySlug(slug) {
        const response = await apiClient.get(`/brands/${slug}`);
        return response.data;
    },
};
export default BrandService;
//# sourceMappingURL=BrandService.js.map