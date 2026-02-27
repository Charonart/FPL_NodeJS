/**
 * Admin Service - API calls cho Admin Dashboard
 */
import { apiClient } from './ApiClient.js';
export const AdminService = {
    /**
     * Get dashboard statistics
     */
    async getDashboardStats() {
        const response = await apiClient.get('/admin/dashboard');
        return response.data;
    },
    /**
     * Get products list (admin)
     */
    async getProducts(params = {}) {
        const response = await apiClient.get('/admin/products', params);
        return response.data;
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
        const response = await apiClient.post('/admin/products', data);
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
};
export default AdminService;
//# sourceMappingURL=AdminService.js.map