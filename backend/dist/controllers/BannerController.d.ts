import { Request, Response } from 'express';
/**
 * BannerController - Handles banner/CMS-related API requests
 */
export declare class BannerController {
    /**
     * GET /api/v1/banners
     * Get banners
     * Query params: position (e.g., 'home_top', 'home_middle')
     */
    static getBanners(req: Request, res: Response): Promise<void>;
    /**
     * GET /api/v1/banners/:id
     * Get banner by ID
     */
    static getBannerById(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=BannerController.d.ts.map