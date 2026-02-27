import { Request, Response } from 'express';
/**
 * ProductController - Handles product-related API requests
 */
export declare class ProductController {
    /**
     * GET /api/v1/products
     * Get products with filters and pagination
     * Query params: q, category, brand, sort, limit, page, featured, new
     */
    static getProducts(req: Request, res: Response): Promise<void>;
    /**
     * GET /api/v1/products/:slug
     * Get single product by slug
     */
    static getProductBySlug(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=ProductController.d.ts.map