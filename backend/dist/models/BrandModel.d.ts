/**
 * Brand interface matching API response format
 */
interface Brand {
    id: string;
    name: string;
    slug: string;
    image: string | null;
}
/**
 * BrandModel - Handles brand-related database operations
 */
export declare class BrandModel {
    /**
     * Find all active brands, optionally filter by featured
     */
    static findAll(featured?: boolean): Promise<Brand[]>;
    /**
     * Find brand by slug
     */
    static findBySlug(slug: string): Promise<Brand | null>;
    /**
     * Find brand by ID
     */
    static findById(id: string): Promise<Brand | null>;
}
export {};
//# sourceMappingURL=BrandModel.d.ts.map