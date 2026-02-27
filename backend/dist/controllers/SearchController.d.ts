import { Request, Response } from 'express';
/**
 * SearchController - Handles search-related API requests
 */
export declare class SearchController {
    /**
     * GET /api/v1/search/trending
     * Get trending keywords
     */
    static getTrending(req: Request, res: Response): Promise<void>;
    /**
     * POST /api/v1/search/log
     * Log a search query (for analytics)
     */
    static logSearch(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=SearchController.d.ts.map