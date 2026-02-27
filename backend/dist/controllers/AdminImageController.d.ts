import { Request, Response } from 'express';
import { z } from 'zod';
export declare const createImageSchema: z.ZodObject<{
    body: z.ZodObject<{
        image_url: z.ZodString;
        variant_id: z.ZodOptional<z.ZodString>;
        is_primary: z.ZodOptional<z.ZodBoolean>;
        alt_text: z.ZodOptional<z.ZodString>;
        display_order: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const updateImageSchema: z.ZodObject<{
    body: z.ZodObject<{
        image_url: z.ZodOptional<z.ZodString>;
        is_primary: z.ZodOptional<z.ZodBoolean>;
        alt_text: z.ZodOptional<z.ZodString>;
        display_order: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
}, z.core.$strip>;
/**
 * AdminImageController - Handles product image CRUD
 */
export declare class AdminImageController {
    /**
     * GET /api/v1/admin/products/:productId/images
     */
    static getImages(req: Request, res: Response): Promise<void>;
    /**
     * POST /api/v1/admin/products/:productId/images
     */
    static createImage(req: Request, res: Response): Promise<void>;
    /**
     * PUT /api/v1/admin/images/:id
     */
    static updateImage(req: Request, res: Response): Promise<void>;
    /**
     * DELETE /api/v1/admin/images/:id
     */
    static deleteImage(req: Request, res: Response): Promise<void>;
    /**
     * PUT /api/v1/admin/images/:id/primary
     */
    static setPrimary(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=AdminImageController.d.ts.map