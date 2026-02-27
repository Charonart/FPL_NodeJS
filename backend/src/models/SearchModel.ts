import { pool } from '../config/database';
import { slugify } from '../utils/helpers';

/**
 * Search interface
 */
interface TrendingKeyword {
  id: string;
  keyword: string;
  slug: string;
}

/**
 * SearchModel - Handles search-related database operations
 */
export class SearchModel {
  /**
   * Get active trending keywords sorted by search_count
   */
  static async getActiveTrending(limit: number = 10): Promise<TrendingKeyword[]> {
    const query = `
      SELECT id, keyword
      FROM trending_keywords
      WHERE is_active = true
      ORDER BY search_count DESC, click_count DESC
      LIMIT $1
    `;

    const result = await pool.query(query, [limit]);
    
    // Add slug to each keyword
    return result.rows.map(row => ({
      id: row.id,
      keyword: row.keyword,
      slug: slugify(row.keyword)
    }));
  }

  /**
   * Increment search count for a keyword
   */
  static async incrementSearchCount(keyword: string): Promise<void> {
    const query = `
      UPDATE trending_keywords
      SET search_count = search_count + 1,
          last_updated = CURRENT_TIMESTAMP
      WHERE keyword = $1
    `;

    await pool.query(query, [keyword]);
  }

  /**
   * Log a search query (for analytics)
   */
  static async logSearchQuery(keyword: string): Promise<void> {
    // Insert or update the keyword
    const query = `
      INSERT INTO trending_keywords (keyword, search_count, is_active)
      VALUES ($1, 1, true)
      ON CONFLICT (keyword)
      DO UPDATE SET search_count = trending_keywords.search_count + 1,
                    last_updated = CURRENT_TIMESTAMP
    `;

    await pool.query(query, [keyword]);
  }
}
