/**
 * Brand Service - API calls cho Brands
 */
import type { Brand } from '../models/Brand.js';
export declare const BrandService: {
    /**
     * Get all brands
     */
    getAll(): Promise<Brand[]>;
    /**
     * Get featured brands
     */
    getFeatured(): Promise<Brand[]>;
    /**
     * Get brand by slug
     */
    getBySlug(slug: string): Promise<Brand>;
};
export default BrandService;
//# sourceMappingURL=BrandService.d.ts.map