/**
 * Admin Service - API calls cho Admin Dashboard
 */
import type { DashboardStats } from "../models/Dashboard.js";
import type { AdminProduct, AdminProductInput, AdminProductListParams, AdminProductImage, AdminProductVariant, AdminGift, ImageInput, VariantInput, AdminCategory, AdminCategoryInput, AdminCategoryListParams, AdminBrand, AdminBrandInput, AdminBrandListParams, AdminGiftFull, AdminGiftInput, AdminGiftListParams } from "../models/AdminProduct.js";
import type { AdminOrder } from "../models/AdminOrder.js";
export declare const AdminService: {
    /**
     * Get product images
     */
    getProductImages(productId: string): Promise<AdminProductImage[]>;
    /**
     * Add product image
     */
    addProductImage(productId: string, data: ImageInput): Promise<AdminProductImage>;
    /**
     * Update product image (is_primary, alt_text, display_order, etc.)
     */
    updateProductImage(imageId: string, data: Partial<ImageInput>): Promise<AdminProductImage>;
    /**
     * Delete product image
     */
    deleteProductImage(imageId: string): Promise<void>;
    /**
     * Get product variants
     */
    getProductVariants(productId: string): Promise<AdminProductVariant[]>;
    /**
     * Create product variant
     */
    createProductVariant(productId: string, data: VariantInput): Promise<AdminProductVariant>;
    /**
     * Update product variant
     */
    updateProductVariant(variantId: string, data: Partial<VariantInput>): Promise<AdminProductVariant>;
    /**
     * Delete product variant
     */
    deleteProductVariant(variantId: string): Promise<void>;
    /**
     * Get categories (paginated)
     */
    getCategories(params?: AdminCategoryListParams): Promise<{
        categories: AdminCategory[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
    /**
     * Get single category
     */
    getCategory(id: string): Promise<AdminCategory>;
    /**
     * Create category
     */
    createCategory(data: AdminCategoryInput): Promise<AdminCategory>;
    /**
     * Update category
     */
    updateCategory(id: string, data: Partial<AdminCategoryInput>): Promise<AdminCategory>;
    /**
     * Delete category
     */
    deleteCategory(id: string): Promise<void>;
    /**
     * Get brands (paginated)
     */
    getBrands(params?: AdminBrandListParams): Promise<{
        brands: AdminBrand[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
    /**
     * Get single brand
     */
    getBrand(id: string): Promise<AdminBrand>;
    /**
     * Create brand
     */
    createBrand(data: AdminBrandInput): Promise<AdminBrand>;
    /**
     * Update brand
     */
    updateBrand(id: string, data: Partial<AdminBrandInput>): Promise<AdminBrand>;
    /**
     * Delete brand
     */
    deleteBrand(id: string): Promise<void>;
    /**
     * Get gifts (paginated, for management page)
     */
    getGiftsManage(params?: AdminGiftListParams): Promise<{
        gifts: AdminGiftFull[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
    /**
     * Get single gift
     */
    getGift(id: string): Promise<AdminGiftFull>;
    /**
     * Create gift
     */
    createGift(data: AdminGiftInput): Promise<AdminGiftFull>;
    /**
     * Update gift
     */
    updateGift(id: string, data: Partial<AdminGiftInput>): Promise<AdminGiftFull>;
    /**
     * Delete gift
     */
    deleteGift(id: string): Promise<void>;
    /**
     * Get all available gifts (for dropdown selection)
     */
    getAllGifts(): Promise<AdminGift[]>;
    /**
     * Get gifts attached to a product
     */
    getProductGifts(productId: string): Promise<any[]>;
    /**
     * Add gift to product
     */
    addProductGift(productId: string, giftId: string): Promise<any>;
    /**
     * Remove gift from product
     */
    removeProductGift(productId: string, giftId: string): Promise<void>;
    /**
     * Get dashboard statistics
     */
    getDashboardStats(): Promise<DashboardStats>;
    /**
     * Get products list (admin)
     */
    getProducts(params?: AdminProductListParams): Promise<{
        products: AdminProduct[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
    /**
     * Get single product
     */
    getProduct(id: string): Promise<AdminProduct>;
    /**
     * Create product
     */
    createProduct(data: AdminProductInput): Promise<AdminProduct>;
    /**
     * Update product
     */
    updateProduct(id: string, data: Partial<AdminProductInput>): Promise<AdminProduct>;
    /**
     * Delete product
     */
    deleteProduct(id: string): Promise<void>;
    /**
     * Toggle product active status
     */
    toggleProductStatus(id: string, isActive: boolean): Promise<AdminProduct>;
    /**
     * Get orders list
     */
    getOrders(params?: {
        page?: number;
        limit?: number;
        status?: string;
    }): Promise<{
        orders: AdminOrder[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
    /**
     * Get single order
     */
    getOrder(id: string): Promise<AdminOrder>;
    /**
     * Update order status
     */
    updateOrderStatus(id: string, status: string): Promise<AdminOrder>;
};
export default AdminService;
//# sourceMappingURL=AdminService.d.ts.map