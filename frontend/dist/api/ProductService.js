/**
 * Product Service - API calls cho Products
 */
import { apiClient } from './ApiClient.js';
export const ProductService = {
    /**
     * Get all products with filters
     */
    async getAll(params = {}) {
        const response = await apiClient.get('/products', params);
        return response.data;
    },
    /**
     * Get featured products
     */
    async getFeatured(limit = 8) {
        const response = await apiClient.get('/products', {
            featured: true,
            limit,
        });
        return response.data.products;
    },
    /**
     * Get new products
     */
    async getNew(limit = 8) {
        const response = await apiClient.get('/products', {
            sort: 'newest',
            limit,
        });
        return response.data.products;
    },
    /**
     * Get product by slug
     */
    async getBySlug(slug) {
        const response = await apiClient.get(`/products/${slug}`);
        return response.data;
    },
    /**
     * Get products by category
     */
    async getByCategory(categoryId, params = {}) {
        const response = await apiClient.get('/products', {
            ...params,
            category_id: categoryId,
        });
        return response.data;
    },
    /**
     * Get products by brand
     */
    async getByBrand(brandId, params = {}) {
        const response = await apiClient.get('/products', {
            ...params,
            brand_id: brandId,
        });
        return response.data;
    },
    /**
     * Search products
     */
    async search(query, params = {}) {
        const response = await apiClient.get('/products', {
            ...params,
            q: query,
        });
        return response.data;
    },
};
export default ProductService;
//# sourceMappingURL=ProductService.js.map