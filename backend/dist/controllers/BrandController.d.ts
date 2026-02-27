import { Request, Response } from 'express';
/**
 * BrandController - Handles brand-related API requests
 */
export declare class BrandController {
    /**
     * GET /api/v1/brands
     * Get all brands
     * Query params: featured (boolean)
     */
    static getBrands(req: Request, res: Response): Promise<void>;
    /**
     * GET /api/v1/brands/:slug
     * Get brand by slug
     */
    static getBrandBySlug(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=BrandController.d.ts.map