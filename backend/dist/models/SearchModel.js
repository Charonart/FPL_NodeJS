"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchModel = void 0;
const database_1 = require("../config/database");
const helpers_1 = require("../utils/helpers");
/**
 * SearchModel - Handles search-related database operations
 */
class SearchModel {
    /**
     * Get active trending keywords sorted by search_count
     */
    static async getActiveTrending(limit = 10) {
        const query = `
      SELECT id, keyword
      FROM trending_keywords
      WHERE is_active = true
      ORDER BY search_count DESC, click_count DESC
      LIMIT $1
    `;
        const result = await database_1.pool.query(query, [limit]);
        // Add slug to each keyword
        return result.rows.map(row => ({
            id: row.id,
            keyword: row.keyword,
            slug: (0, helpers_1.slugify)(row.keyword)
        }));
    }
    /**
     * Increment search count for a keyword
     */
    static async incrementSearchCount(keyword) {
        const query = `
      UPDATE trending_keywords
      SET search_count = search_count + 1,
          last_updated = CURRENT_TIMESTAMP
      WHERE keyword = $1
    `;
        await database_1.pool.query(query, [keyword]);
    }
    /**
     * Log a search query (for analytics)
     */
    static async logSearchQuery(keyword) {
        // Insert or update the keyword
        const query = `
      INSERT INTO trending_keywords (keyword, search_count, is_active)
      VALUES ($1, 1, true)
      ON CONFLICT (keyword)
      DO UPDATE SET search_count = trending_keywords.search_count + 1,
                    last_updated = CURRENT_TIMESTAMP
    `;
        await database_1.pool.query(query, [keyword]);
    }
}
exports.SearchModel = SearchModel;
//# sourceMappingURL=SearchModel.js.map