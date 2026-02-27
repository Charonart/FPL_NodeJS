import { Request, Response } from 'express';
import { SearchModel } from '../models/SearchModel';
import { successResponse, errorResponse } from '../utils/helpers';

/**
 * SearchController - Handles search-related API requests
 */
export class SearchController {
  /**
   * GET /api/v1/search/trending
   * Get trending keywords
   */
  static async getTrending(req: Request, res: Response): Promise<void> {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const trending = await SearchModel.getActiveTrending(limit);
      
      successResponse(res, trending, 'Lấy danh sách từ khóa hot thành công');
    } catch (error) {
      console.error('Error fetching trending keywords:', error);
      errorResponse(res, 'Failed to fetch trending keywords', 500);
    }
  }

  /**
   * POST /api/v1/search/log
   * Log a search query (for analytics)
   */
  static async logSearch(req: Request, res: Response): Promise<void> {
    try {
      const { keyword } = req.body;
      
      if (!keyword) {
        errorResponse(res, 'Keyword is required', 400);
        return;
      }

      await SearchModel.logSearchQuery(keyword);
      successResponse(res, { message: 'Search logged successfully' });
    } catch (error) {
      console.error('Error logging search:', error);
      errorResponse(res, 'Failed to log search', 500);
    }
  }
}
