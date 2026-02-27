import { Request, Response } from 'express';
import { z } from 'zod';
export declare const createProductSchema: z.ZodObject<{
    body: z.ZodObject<{
        name: z.ZodString;
        price: z.ZodNumber;
        original_price: z.ZodOptional<z.ZodNumber>;
        category_id: z.ZodOptional<z.ZodString>;
        brand_id: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        short_description: z.ZodOptional<z.ZodString>;
        sku: z.ZodOptional<z.ZodString>;
        weight_grams: z.ZodOptional<z.ZodNumber>;
        is_featured: z.ZodOptional<z.ZodBoolean>;
        is_new: z.ZodOptional<z.ZodBoolean>;
        is_active: z.ZodOptional<z.ZodBoolean>;
        meta_title: z.ZodOptional<z.ZodString>;
        meta_description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const updateProductSchema: z.ZodObject<{
    body: z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        price: z.ZodOptional<z.ZodNumber>;
        original_price: z.ZodOptional<z.ZodNumber>;
        category_id: z.ZodOptional<z.ZodString>;
        brand_id: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        short_description: z.ZodOptional<z.ZodString>;
        sku: z.ZodOptional<z.ZodString>;
        weight_grams: z.ZodOptional<z.ZodNumber>;
        is_featured: z.ZodOptional<z.ZodBoolean>;
        is_new: z.ZodOptional<z.ZodBoolean>;
        is_active: z.ZodOptional<z.ZodBoolean>;
        meta_title: z.ZodOptional<z.ZodString>;
        meta_description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
/**
 * AdminProductController - Handles product CRUD for admin
 */
export declare class AdminProductController {
    /**
     * GET /api/v1/admin/products
     */
    static getProducts(req: Request, res: Response): Promise<void>;
    /**
     * GET /api/v1/admin/products/:id
     */
    static getProduct(req: Request, res: Response): Promise<void>;
    /**
     * POST /api/v1/admin/products
     */
    static createProduct(req: Request, res: Response): Promise<void>;
    /**
     * PUT /api/v1/admin/products/:id
     */
    static updateProduct(req: Request, res: Response): Promise<void>;
    /**
     * DELETE /api/v1/admin/products/:id
     */
    static deleteProduct(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=AdminProductController.d.ts.map