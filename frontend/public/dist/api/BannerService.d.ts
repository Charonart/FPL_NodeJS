/**
 * Banner Service - API calls cho Banners
 */
import type { Banner } from '../models/Banner.js';
export declare const BannerService: {
    /**
     * Get all active banners
     */
    getAll(): Promise<Banner[]>;
    /**
     * Get banners by position
     */
    getByPosition(position: string): Promise<Banner[]>;
    /**
     * Get hero banners (main slider)
     */
    getHeroBanners(): Promise<Banner[]>;
};
export default BannerService;
//# sourceMappingURL=BannerService.d.ts.map