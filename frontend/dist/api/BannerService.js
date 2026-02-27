/**
 * Banner Service - API calls cho Banners
 */
import { apiClient } from './ApiClient.js';
export const BannerService = {
    /**
     * Get all active banners
     */
    async getAll() {
        const response = await apiClient.get('/banners');
        return response.data;
    },
    /**
     * Get banners by position
     */
    async getByPosition(position) {
        const response = await apiClient.get('/banners', {
            position,
        });
        return response.data;
    },
    /**
     * Get hero banners (main slider)
     */
    async getHeroBanners() {
        return this.getByPosition('hero');
    },
};
export default BannerService;
//# sourceMappingURL=BannerService.js.map