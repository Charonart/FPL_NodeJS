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
export declare class SearchModel {
    /**
     * Get active trending keywords sorted by search_count
     */
    static getActiveTrending(limit?: number): Promise<TrendingKeyword[]>;
    /**
     * Increment search count for a keyword
     */
    static incrementSearchCount(keyword: string): Promise<void>;
    /**
     * Log a search query (for analytics)
     */
    static logSearchQuery(keyword: string): Promise<void>;
}
export {};
//# sourceMappingURL=SearchModel.d.ts.map