export interface CreateVariantInput {
    product_id: string;
    sku?: string;
    color?: string;
    size?: string;
    capacity?: string;
    price_override?: number;
    stock_quantity: number;
    is_active?: boolean;
}
export interface UpdateVariantInput {
    sku?: string;
    color?: string;
    size?: string;
    capacity?: string;
    price_override?: number;
    stock_quantity?: number;
    is_active?: boolean;
}
/**
 * AdminVariantModel - CRUD operations for product variants
 */
export declare class AdminVariantModel {
    /**
     * Get all variants of a product
     */
    static findByProductId(productId: string): Promise<any[]>;
    /**
     * Find variant by ID
     */
    static findById(id: string): Promise<any>;
    /**
     * Create a new variant
     */
    static create(input: CreateVariantInput): Promise<any>;
    /**
     * Update a variant
     */
    static update(id: string, input: UpdateVariantInput): Promise<any>;
    /**
     * Delete a variant
     */
    static delete(id: string): Promise<any>;
    /**
     * Update stock quantity
     */
    static updateStock(id: string, quantity: number): Promise<any>;
}
//# sourceMappingURL=AdminVariantModel.d.ts.map