/**
 * Category interface matching API response format
 */
interface Category {
    id: string;
    name: string;
    slug: string;
    icon_name: string | null;
    parent_id: string | null;
    show_on_home: boolean;
    priority: number;
}
/**
 * CategoryModel - Handles category-related database operations
 */
export declare class CategoryModel {
    /**
     * Find all active categories sorted by priority
     */
    static findAll(showOnHomeOnly?: boolean): Promise<Category[]>;
    /**
     * Find category by slug
     */
    static findBySlug(slug: string): Promise<Category | null>;
    /**
     * Find category by ID
     */
    static findById(id: string): Promise<Category | null>;
}
export {};
//# sourceMappingURL=CategoryModel.d.ts.map