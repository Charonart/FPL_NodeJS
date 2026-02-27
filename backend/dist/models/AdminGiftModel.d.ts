/**
 * AdminGiftModel - Manage product-gift associations
 */
export declare class AdminGiftModel {
    /**
     * Get all gifts linked to a product
     */
    static findByProductId(productId: string): Promise<any[]>;
    /**
     * Get all available gifts (for selection)
     */
    static findAllGifts(): Promise<any[]>;
    /**
     * Link a gift to a product
     */
    static addGift(productId: string, giftId: string): Promise<any>;
    /**
     * Remove a gift from a product
     */
    static removeGift(productId: string, giftId: string): Promise<any>;
    /**
     * Toggle gift link active status
     */
    static toggleGiftActive(productId: string, giftId: string): Promise<any>;
}
//# sourceMappingURL=AdminGiftModel.d.ts.map