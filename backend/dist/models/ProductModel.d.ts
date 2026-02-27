/**
 * Product interface matching API response format
 */
interface Product {
    id: string;
    name: string;
    slug: string;
    brand: {
        name: string;
        slug: string;
    } | null;
    image: string | null;
    price: number;
    original_price: number | null;
    rating: number | null;
    sold_count: number | null;
    has_gift: boolean;
    category_slug: string | null;
}
/**
 * Product filters interface
 */
interface ProductFilters {
    q?: string;
    category?: string;
    brand?: string;
    sort?: string;
    is_featured?: boolean;
    is_new?: boolean;
}
/**
 * Pagination interface
 */
interface Pagination {
    page: number;
    limit: number;
}
/**
 * ProductModel - Handles product-related database operations
 */
export declare class ProductModel {
    /**
     * Find all products with filters and pagination
     */
    static findAll(filters?: ProductFilters, pagination?: Pagination): Promise<Product[]>;
    /**
     * Count products matching filters
     */
    static count(filters?: ProductFilters): Promise<number>;
    /**
     * Find product by slug
     */
    static findBySlug(slug: string): Promise<Product | null>;
}
export {};
//# sourceMappingURL=ProductModel.d.ts.map