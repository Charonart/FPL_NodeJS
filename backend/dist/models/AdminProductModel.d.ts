export interface CreateProductInput {
    name: string;
    price: number;
    original_price?: number;
    category_id?: string;
    brand_id?: string;
    description?: string;
    short_description?: string;
    sku?: string;
    weight_grams?: number;
    is_featured?: boolean;
    is_new?: boolean;
    is_active?: boolean;
    meta_title?: string;
    meta_description?: string;
}
export interface UpdateProductInput {
    name?: string;
    price?: number;
    original_price?: number;
    category_id?: string;
    brand_id?: string;
    description?: string;
    short_description?: string;
    sku?: string;
    weight_grams?: number;
    is_featured?: boolean;
    is_new?: boolean;
    is_active?: boolean;
    meta_title?: string;
    meta_description?: string;
}
/**
 * AdminProductModel - CRUD operations for products (Admin only)
 */
export declare class AdminProductModel {
    /**
     * Get all products with pagination (Admin view - includes inactive)
     */
    static findAll(pagination: {
        page: number;
        limit: number;
    }, filters?: {
        q?: string;
        category_id?: string;
        brand_id?: string;
        is_active?: boolean;
    }): Promise<any[]>;
    /**
     * Count all products with filters
     */
    static count(filters?: {
        q?: string;
        category_id?: string;
        brand_id?: string;
        is_active?: boolean;
    }): Promise<number>;
    /**
     * Find product by ID with variants, images, gifts
     */
    static findById(id: string): Promise<any>;
    /**
     * Create a new product
     */
    static create(input: CreateProductInput): Promise<any>;
    /**
     * Update a product
     */
    static update(id: string, input: UpdateProductInput): Promise<any>;
    /**
     * Soft delete a product
     */
    static delete(id: string): Promise<any>;
}
//# sourceMappingURL=AdminProductModel.d.ts.map