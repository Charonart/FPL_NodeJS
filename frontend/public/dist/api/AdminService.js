/**
 * Admin Service - API calls cho Admin Dashboard
 */
import { apiClient } from "./ApiClient.js";
export const AdminService = {
    // ============================================
    // IMAGES
    // ============================================
    /**
     * Get product images
     */
    async getProductImages(productId) {
        const response = await apiClient.get(`/admin/products/${productId}/images`);
        return response.data;
    },
    /**
     * Add product image
     */
    async addProductImage(productId, data) {
        const response = await apiClient.post(`/admin/products/${productId}/images`, data);
        return response.data;
    },
    /**
     * Update product image (is_primary, alt_text, display_order, etc.)
     */
    async updateProductImage(imageId, data) {
        const response = await apiClient.put(`/admin/images/${imageId}`, data);
        return response.data;
    },
    /**
     * Delete product image
     */
    async deleteProductImage(imageId) {
        await apiClient.delete(`/admin/images/${imageId}`);
    },
    // ============================================
    // VARIANTS
    // ============================================
    /**
     * Get product variants
     */
    async getProductVariants(productId) {
        const response = await apiClient.get(`/admin/products/${productId}/variants`);
        return response.data;
    },
    /**
     * Create product variant
     */
    async createProductVariant(productId, data) {
        const response = await apiClient.post(`/admin/products/${productId}/variants`, data);
        return response.data;
    },
    /**
     * Update product variant
     */
    async updateProductVariant(variantId, data) {
        const response = await apiClient.put(`/admin/variants/${variantId}`, data);
        return response.data;
    },
    /**
     * Delete product variant
     */
    async deleteProductVariant(variantId) {
        await apiClient.delete(`/admin/variants/${variantId}`);
    },
    // ============================================
    // CATEGORIES
    // ============================================
    /**
     * Get categories (paginated)
     */
    async getCategories(params = {}) {
        const response = await apiClient.get("/admin/categories", params);
        const categories = response.data || [];
        const pagination = response.pagination || {
            page: 1,
            limit: 20,
            total: 0,
            totalPages: 1,
        };
        return { categories, pagination };
    },
    /**
     * Get single category
     */
    async getCategory(id) {
        const response = await apiClient.get(`/admin/categories/${id}`);
        return response.data;
    },
    /**
     * Create category
     */
    async createCategory(data) {
        const response = await apiClient.post("/admin/categories", data);
        return response.data;
    },
    /**
     * Update category
     */
    async updateCategory(id, data) {
        const response = await apiClient.put(`/admin/categories/${id}`, data);
        return response.data;
    },
    /**
     * Delete category
     */
    async deleteCategory(id) {
        await apiClient.delete(`/admin/categories/${id}`);
    },
    // ============================================
    // BRANDS
    // ============================================
    /**
     * Get brands (paginated)
     */
    async getBrands(params = {}) {
        const response = await apiClient.get("/admin/brands", params);
        const brands = response.data || [];
        const pagination = response.pagination || {
            page: 1,
            limit: 20,
            total: 0,
            totalPages: 1,
        };
        return { brands, pagination };
    },
    /**
     * Get single brand
     */
    async getBrand(id) {
        const response = await apiClient.get(`/admin/brands/${id}`);
        return response.data;
    },
    /**
     * Create brand
     */
    async createBrand(data) {
        const response = await apiClient.post("/admin/brands", data);
        return response.data;
    },
    /**
     * Update brand
     */
    async updateBrand(id, data) {
        const response = await apiClient.put(`/admin/brands/${id}`, data);
        return response.data;
    },
    /**
     * Delete brand
     */
    async deleteBrand(id) {
        await apiClient.delete(`/admin/brands/${id}`);
    },
    // ============================================
    // GIFTS (Entity CRUD)
    // ============================================
    /**
     * Get gifts (paginated, for management page)
     */
    async getGiftsManage(params = {}) {
        const response = await apiClient.get("/admin/gifts/manage", params);
        const gifts = response.data || [];
        const pagination = response.pagination || {
            page: 1,
            limit: 20,
            total: 0,
            totalPages: 1,
        };
        return { gifts, pagination };
    },
    /**
     * Get single gift
     */
    async getGift(id) {
        const response = await apiClient.get(`/admin/gifts/${id}`);
        return response.data;
    },
    /**
     * Create gift
     */
    async createGift(data) {
        const response = await apiClient.post("/admin/gifts/manage", data);
        return response.data;
    },
    /**
     * Update gift
     */
    async updateGift(id, data) {
        const response = await apiClient.put(`/admin/gifts/${id}`, data);
        return response.data;
    },
    /**
     * Delete gift
     */
    async deleteGift(id) {
        await apiClient.delete(`/admin/gifts/${id}`);
    },
    // ============================================
    // GIFTS (Product Associations)
    // ============================================
    /**
     * Get all available gifts (for dropdown selection)
     */
    async getAllGifts() {
        const response = await apiClient.get("/admin/gifts");
        return response.data;
    },
    /**
     * Get gifts attached to a product
     */
    async getProductGifts(productId) {
        const response = await apiClient.get(`/admin/products/${productId}/gifts`);
        return response.data;
    },
    /**
     * Add gift to product
     */
    async addProductGift(productId, giftId) {
        const response = await apiClient.post(`/admin/products/${productId}/gifts`, { gift_id: giftId });
        return response.data;
    },
    /**
     * Remove gift from product
     */
    async removeProductGift(productId, giftId) {
        await apiClient.delete(`/admin/products/${productId}/gifts/${giftId}`);
    },
    // ============================================
    // DASHBOARD
    // ============================================
    /**
     * Get dashboard statistics
     */
    async getDashboardStats() {
        const response = await apiClient.get("/admin/stats");
        return response.data;
    },
    // ============================================
    // PRODUCTS
    // ============================================
    /**
     * Get products list (admin)
     */
    async getProducts(params = {}) {
        const response = await apiClient.get("/admin/products", params);
        const products = response.data || [];
        const pagination = response.pagination || {
            page: 1,
            limit: 10,
            total: 0,
            totalPages: 1,
        };
        return { products, pagination };
    },
    /**
     * Get single product
     */
    async getProduct(id) {
        const response = await apiClient.get(`/admin/products/${id}`);
        return response.data;
    },
    /**
     * Create product
     */
    async createProduct(data) {
        const response = await apiClient.post("/admin/products", data);
        return response.data;
    },
    /**
     * Update product
     */
    async updateProduct(id, data) {
        const response = await apiClient.put(`/admin/products/${id}`, data);
        return response.data;
    },
    /**
     * Delete product
     */
    async deleteProduct(id) {
        await apiClient.delete(`/admin/products/${id}`);
    },
    /**
     * Toggle product active status
     */
    async toggleProductStatus(id, isActive) {
        const response = await apiClient.patch(`/admin/products/${id}`, { is_active: isActive });
        return response.data;
    },
    // ============================================
    // ORDERS
    // ============================================
    /**
     * Get orders list
     */
    async getOrders(params = {}) {
        const response = await apiClient.get("/admin/orders", params);
        const orders = (response.data || []);
        const pagination = response.pagination || {
            page: 1,
            limit: 15,
            total: 0,
            totalPages: 1,
        };
        return {
            orders,
            pagination: {
                page: pagination.page,
                limit: pagination.limit,
                total: pagination.total,
                totalPages: Math.ceil(pagination.total / pagination.limit) || 1,
            },
        };
    },
    /**
     * Get single order
     */
    async getOrder(id) {
        const response = await apiClient.get(`/admin/orders/${id}`);
        return response.data;
    },
    /**
     * Update order status
     */
    async updateOrderStatus(id, status) {
        const response = await apiClient.patch(`/admin/orders/${id}`, {
            status,
        });
        return response.data;
    },
};
export default AdminService;
//# sourceMappingURL=AdminService.js.map