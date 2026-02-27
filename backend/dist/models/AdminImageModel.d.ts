export interface CreateImageInput {
    product_id: string;
    variant_id?: string;
    image_url: string;
    is_primary?: boolean;
    alt_text?: string;
    display_order?: number;
}
export interface UpdateImageInput {
    image_url?: string;
    is_primary?: boolean;
    alt_text?: string;
    display_order?: number;
}
/**
 * AdminImageModel - CRUD operations for product images
 */
export declare class AdminImageModel {
    /**
     * Get all images of a product
     */
    static findByProductId(productId: string): Promise<any[]>;
    /**
     * Find image by ID
     */
    static findById(id: string): Promise<any>;
    /**
     * Create a new image
     */
    static create(input: CreateImageInput): Promise<any>;
    /**
     * Update an image
     */
    static update(id: string, input: UpdateImageInput): Promise<any>;
    /**
     * Delete an image
     */
    static delete(id: string): Promise<any>;
    /**
     * Set image as primary
     */
    static setPrimary(id: string): Promise<any>;
}
//# sourceMappingURL=AdminImageModel.d.ts.map