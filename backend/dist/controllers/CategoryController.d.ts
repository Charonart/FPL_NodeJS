import { Request, Response } from 'express';
/**
 * CategoryController - Handles category-related API requests
 */
export declare class CategoryController {
    /**
     * GET /api/v1/categories
     * Get all categories
     * Query params: home_only (boolean)
     */
    static getCategories(req: Request, res: Response): Promise<void>;
    /**
     * GET /api/v1/categories/:slug
     * Get category by slug
     */
    static getCategoryBySlug(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=CategoryController.d.ts.map