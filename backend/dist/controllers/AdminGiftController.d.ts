import { Request, Response } from 'express';
import { z } from 'zod';
export declare const addGiftSchema: z.ZodObject<{
    body: z.ZodObject<{
        gift_id: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
/**
 * AdminGiftController - Handles product-gift associations
 */
export declare class AdminGiftController {
    /**
     * GET /api/v1/admin/products/:productId/gifts
     */
    static getGifts(req: Request, res: Response): Promise<void>;
    /**
     * GET /api/v1/admin/gifts
     * Get all available gifts for selection
     */
    static getAllGifts(req: Request, res: Response): Promise<void>;
    /**
     * POST /api/v1/admin/products/:productId/gifts
     */
    static addGift(req: Request, res: Response): Promise<void>;
    /**
     * DELETE /api/v1/admin/products/:productId/gifts/:giftId
     */
    static removeGift(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=AdminGiftController.d.ts.map