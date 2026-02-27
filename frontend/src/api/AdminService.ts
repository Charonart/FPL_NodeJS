/**
 * Admin Service - API calls cho Admin Dashboard
 */

import { apiClient } from "./ApiClient.js";
import type { DashboardStats } from "../models/Dashboard.js";
import type {
  AdminProduct,
  AdminProductInput,
  AdminProductListParams,
  AdminProductImage,
  AdminProductVariant,
  AdminGift,
  ImageInput,
  VariantInput,
  AdminCategory,
  AdminCategoryInput,
  AdminCategoryListParams,
  AdminBrand,
  AdminBrandInput,
  AdminBrandListParams,
  AdminGiftFull,
  AdminGiftInput,
  AdminGiftListParams,
} from "../models/AdminProduct.js";
import type { AdminOrder, AdminOrderItem } from "../models/AdminOrder.js";

export const AdminService = {
  // ============================================
  // IMAGES
  // ============================================

  /**
   * Get product images
   */
  async getProductImages(productId: string): Promise<AdminProductImage[]> {
    const response = await apiClient.get<AdminProductImage[]>(
      `/admin/products/${productId}/images`,
    );
    return response.data;
  },

  /**
   * Add product image
   */
  async addProductImage(
    productId: string,
    data: ImageInput,
  ): Promise<AdminProductImage> {
    const response = await apiClient.post<AdminProductImage>(
      `/admin/products/${productId}/images`,
      data,
    );
    return response.data;
  },

  /**
   * Update product image (is_primary, alt_text, display_order, etc.)
   */
  async updateProductImage(
    imageId: string,
    data: Partial<ImageInput>,
  ): Promise<AdminProductImage> {
    const response = await apiClient.put<AdminProductImage>(
      `/admin/images/${imageId}`,
      data,
    );
    return response.data;
  },

  /**
   * Delete product image
   */
  async deleteProductImage(imageId: string): Promise<void> {
    await apiClient.delete(`/admin/images/${imageId}`);
  },

  // ============================================
  // VARIANTS
  // ============================================

  /**
   * Get product variants
   */
  async getProductVariants(productId: string): Promise<AdminProductVariant[]> {
    const response = await apiClient.get<AdminProductVariant[]>(
      `/admin/products/${productId}/variants`,
    );
    return response.data;
  },

  /**
   * Create product variant
   */
  async createProductVariant(
    productId: string,
    data: VariantInput,
  ): Promise<AdminProductVariant> {
    const response = await apiClient.post<AdminProductVariant>(
      `/admin/products/${productId}/variants`,
      data,
    );
    return response.data;
  },

  /**
   * Update product variant
   */
  async updateProductVariant(
    variantId: string,
    data: Partial<VariantInput>,
  ): Promise<AdminProductVariant> {
    const response = await apiClient.put<AdminProductVariant>(
      `/admin/variants/${variantId}`,
      data,
    );
    return response.data;
  },

  /**
   * Delete product variant
   */
  async deleteProductVariant(variantId: string): Promise<void> {
    await apiClient.delete(`/admin/variants/${variantId}`);
  },

  // ============================================
  // CATEGORIES
  // ============================================

  /**
   * Get categories (paginated)
   */
  async getCategories(params: AdminCategoryListParams = {}): Promise<{
    categories: AdminCategory[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  }> {
    const response = await apiClient.get<AdminCategory[]>(
      "/admin/categories",
      params as Record<string, string | number | boolean>,
    );
    const categories = response.data || [];
    const pagination = response.pagination || {
      page: 1,
      limit: 20,
      total: 0,
      totalPages: 1,
    };
    return { categories, pagination };
  },

  /**
   * Get single category
   */
  async getCategory(id: string): Promise<AdminCategory> {
    const response = await apiClient.get<AdminCategory>(
      `/admin/categories/${id}`,
    );
    return response.data;
  },

  /**
   * Create category
   */
  async createCategory(data: AdminCategoryInput): Promise<AdminCategory> {
    const response = await apiClient.post<AdminCategory>(
      "/admin/categories",
      data,
    );
    return response.data;
  },

  /**
   * Update category
   */
  async updateCategory(
    id: string,
    data: Partial<AdminCategoryInput>,
  ): Promise<AdminCategory> {
    const response = await apiClient.put<AdminCategory>(
      `/admin/categories/${id}`,
      data,
    );
    return response.data;
  },

  /**
   * Delete category
   */
  async deleteCategory(id: string): Promise<void> {
    await apiClient.delete(`/admin/categories/${id}`);
  },

  // ============================================
  // BRANDS
  // ============================================

  /**
   * Get brands (paginated)
   */
  async getBrands(params: AdminBrandListParams = {}): Promise<{
    brands: AdminBrand[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  }> {
    const response = await apiClient.get<AdminBrand[]>(
      "/admin/brands",
      params as Record<string, string | number | boolean>,
    );
    const brands = response.data || [];
    const pagination = response.pagination || {
      page: 1,
      limit: 20,
      total: 0,
      totalPages: 1,
    };
    return { brands, pagination };
  },

  /**
   * Get single brand
   */
  async getBrand(id: string): Promise<AdminBrand> {
    const response = await apiClient.get<AdminBrand>(`/admin/brands/${id}`);
    return response.data;
  },

  /**
   * Create brand
   */
  async createBrand(data: AdminBrandInput): Promise<AdminBrand> {
    const response = await apiClient.post<AdminBrand>("/admin/brands", data);
    return response.data;
  },

  /**
   * Update brand
   */
  async updateBrand(
    id: string,
    data: Partial<AdminBrandInput>,
  ): Promise<AdminBrand> {
    const response = await apiClient.put<AdminBrand>(
      `/admin/brands/${id}`,
      data,
    );
    return response.data;
  },

  /**
   * Delete brand
   */
  async deleteBrand(id: string): Promise<void> {
    await apiClient.delete(`/admin/brands/${id}`);
  },

  // ============================================
  // GIFTS (Entity CRUD)
  // ============================================

  /**
   * Get gifts (paginated, for management page)
   */
  async getGiftsManage(params: AdminGiftListParams = {}): Promise<{
    gifts: AdminGiftFull[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  }> {
    const response = await apiClient.get<AdminGiftFull[]>(
      "/admin/gifts/manage",
      params as Record<string, string | number | boolean>,
    );
    const gifts = response.data || [];
    const pagination = response.pagination || {
      page: 1,
      limit: 20,
      total: 0,
      totalPages: 1,
    };
    return { gifts, pagination };
  },

  /**
   * Get single gift
   */
  async getGift(id: string): Promise<AdminGiftFull> {
    const response = await apiClient.get<AdminGiftFull>(`/admin/gifts/${id}`);
    return response.data;
  },

  /**
   * Create gift
   */
  async createGift(data: AdminGiftInput): Promise<AdminGiftFull> {
    const response = await apiClient.post<AdminGiftFull>(
      "/admin/gifts/manage",
      data,
    );
    return response.data;
  },

  /**
   * Update gift
   */
  async updateGift(
    id: string,
    data: Partial<AdminGiftInput>,
  ): Promise<AdminGiftFull> {
    const response = await apiClient.put<AdminGiftFull>(
      `/admin/gifts/${id}`,
      data,
    );
    return response.data;
  },

  /**
   * Delete gift
   */
  async deleteGift(id: string): Promise<void> {
    await apiClient.delete(`/admin/gifts/${id}`);
  },

  // ============================================
  // GIFTS (Product Associations)
  // ============================================

  /**
   * Get all available gifts (for dropdown selection)
   */
  async getAllGifts(): Promise<AdminGift[]> {
    const response = await apiClient.get<AdminGift[]>("/admin/gifts");
    return response.data;
  },

  /**
   * Get gifts attached to a product
   */
  async getProductGifts(productId: string): Promise<any[]> {
    const response = await apiClient.get<any[]>(
      `/admin/products/${productId}/gifts`,
    );
    return response.data;
  },

  /**
   * Add gift to product
   */
  async addProductGift(productId: string, giftId: string): Promise<any> {
    const response = await apiClient.post<any>(
      `/admin/products/${productId}/gifts`,
      { gift_id: giftId },
    );
    return response.data;
  },

  /**
   * Remove gift from product
   */
  async removeProductGift(productId: string, giftId: string): Promise<void> {
    await apiClient.delete(`/admin/products/${productId}/gifts/${giftId}`);
  },

  // ============================================
  // DASHBOARD
  // ============================================

  /**
   * Get dashboard statistics
   */
  async getDashboardStats(): Promise<DashboardStats> {
    const response = await apiClient.get<DashboardStats>("/admin/stats");
    return response.data;
  },

  // ============================================
  // PRODUCTS
  // ============================================

  /**
   * Get products list (admin)
   */
  async getProducts(params: AdminProductListParams = {}): Promise<{
    products: AdminProduct[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  }> {
    const response = await apiClient.get<AdminProduct[]>(
      "/admin/products",
      params as Record<string, string | number | boolean>,
    );

    const products = response.data || [];
    const pagination = response.pagination || {
      page: 1,
      limit: 10,
      total: 0,
      totalPages: 1,
    };

    return { products, pagination };
  },

  /**
   * Get single product
   */
  async getProduct(id: string): Promise<AdminProduct> {
    const response = await apiClient.get<AdminProduct>(`/admin/products/${id}`);
    return response.data;
  },

  /**
   * Create product
   */
  async createProduct(data: AdminProductInput): Promise<AdminProduct> {
    const response = await apiClient.post<AdminProduct>(
      "/admin/products",
      data,
    );
    return response.data;
  },

  /**
   * Update product
   */
  async updateProduct(
    id: string,
    data: Partial<AdminProductInput>,
  ): Promise<AdminProduct> {
    const response = await apiClient.put<AdminProduct>(
      `/admin/products/${id}`,
      data,
    );
    return response.data;
  },

  /**
   * Delete product
   */
  async deleteProduct(id: string): Promise<void> {
    await apiClient.delete(`/admin/products/${id}`);
  },

  /**
   * Toggle product active status
   */
  async toggleProductStatus(
    id: string,
    isActive: boolean,
  ): Promise<AdminProduct> {
    const response = await apiClient.patch<AdminProduct>(
      `/admin/products/${id}`,
      { is_active: isActive },
    );
    return response.data;
  },

  // ============================================
  // ORDERS
  // ============================================

  /**
   * Get orders list
   */
  async getOrders(
    params: { page?: number; limit?: number; status?: string } = {},
  ): Promise<{
    orders: AdminOrder[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  }> {
    const response = await apiClient.get<AdminOrder[]>(
      "/admin/orders",
      params as Record<string, string | number | boolean>,
    );

    const orders = (response.data || []) as AdminOrder[];
    const pagination = response.pagination || {
      page: 1,
      limit: 15,
      total: 0,
      totalPages: 1,
    };

    return {
      orders,
      pagination: {
        page: pagination.page,
        limit: pagination.limit,
        total: pagination.total,
        totalPages: Math.ceil(pagination.total / pagination.limit) || 1,
      },
    };
  },

  /**
   * Get single order
   */
  async getOrder(id: string): Promise<AdminOrder> {
    const response = await apiClient.get<AdminOrder>(`/admin/orders/${id}`);
    return response.data;
  },

  /**
   * Update order status
   */
  async updateOrderStatus(id: string, status: string): Promise<AdminOrder> {
    const response = await apiClient.patch<AdminOrder>(`/admin/orders/${id}`, {
      status,
    });
    return response.data;
  },
};

export default AdminService;
