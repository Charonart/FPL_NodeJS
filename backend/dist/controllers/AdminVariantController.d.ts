import { Request, Response } from 'express';
import { z } from 'zod';
export declare const createVariantSchema: z.ZodObject<{
    body: z.ZodObject<{
        sku: z.ZodOptional<z.ZodString>;
        color: z.ZodOptional<z.ZodString>;
        size: z.ZodOptional<z.ZodString>;
        capacity: z.ZodOptional<z.ZodString>;
        price_override: z.ZodOptional<z.ZodNumber>;
        stock_quantity: z.ZodNumber;
        is_active: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const updateVariantSchema: z.ZodObject<{
    body: z.ZodObject<{
        sku: z.ZodOptional<z.ZodString>;
        color: z.ZodOptional<z.ZodString>;
        size: z.ZodOptional<z.ZodString>;
        capacity: z.ZodOptional<z.ZodString>;
        price_override: z.ZodOptional<z.ZodNumber>;
        stock_quantity: z.ZodOptional<z.ZodNumber>;
        is_active: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>;
}, z.core.$strip>;
/**
 * AdminVariantController - Handles product variant CRUD
 */
export declare class AdminVariantController {
    /**
     * GET /api/v1/admin/products/:productId/variants
     */
    static getVariants(req: Request, res: Response): Promise<void>;
    /**
     * POST /api/v1/admin/products/:productId/variants
     */
    static createVariant(req: Request, res: Response): Promise<void>;
    /**
     * PUT /api/v1/admin/variants/:id
     */
    static updateVariant(req: Request, res: Response): Promise<void>;
    /**
     * DELETE /api/v1/admin/variants/:id
     */
    static deleteVariant(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=AdminVariantController.d.ts.map