/**
 * Product Service - API calls cho Products
 */
import type { Product, ProductListParams, ProductListResponse } from "../models/Product.js";
export declare const ProductService: {
    /**
     * Get all products with filters
     */
    getAll(params?: ProductListParams): Promise<ProductListResponse>;
    /**
     * Get featured products
     */
    getFeatured(limit?: number): Promise<Product[]>;
    /**
     * Get new products
     */
    getNew(limit?: number): Promise<Product[]>;
    /**
     * Get product by slug
     */
    getBySlug(slug: string): Promise<Product>;
    /**
     * Get product by ID
     */
    getById(id: string): Promise<Product>;
    /**
     * Get products by category
     */
    getByCategory(categoryId: string, params?: ProductListParams): Promise<ProductListResponse>;
    /**
     * Get products by brand
     */
    getByBrand(brandId: string, params?: ProductListParams): Promise<ProductListResponse>;
    /**
     * Search products
     */
    search(query: string, params?: ProductListParams): Promise<ProductListResponse>;
};
export default ProductService;
//# sourceMappingURL=ProductService.d.ts.map