"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchController = void 0;
const SearchModel_1 = require("../models/SearchModel");
const helpers_1 = require("../utils/helpers");
/**
 * SearchController - Handles search-related API requests
 */
class SearchController {
    /**
     * GET /api/v1/search/trending
     * Get trending keywords
     */
    static async getTrending(req, res) {
        try {
            const limit = parseInt(req.query.limit) || 10;
            const trending = await SearchModel_1.SearchModel.getActiveTrending(limit);
            (0, helpers_1.successResponse)(res, trending, 'Lấy danh sách từ khóa hot thành công');
        }
        catch (error) {
            console.error('Error fetching trending keywords:', error);
            (0, helpers_1.errorResponse)(res, 'Failed to fetch trending keywords', 500);
        }
    }
    /**
     * POST /api/v1/search/log
     * Log a search query (for analytics)
     */
    static async logSearch(req, res) {
        try {
            const { keyword } = req.body;
            if (!keyword) {
                (0, helpers_1.errorResponse)(res, 'Keyword is required', 400);
                return;
            }
            await SearchModel_1.SearchModel.logSearchQuery(keyword);
            (0, helpers_1.successResponse)(res, { message: 'Search logged successfully' });
        }
        catch (error) {
            console.error('Error logging search:', error);
            (0, helpers_1.errorResponse)(res, 'Failed to log search', 500);
        }
    }
}
exports.SearchController = SearchController;
//# sourceMappingURL=SearchController.js.map