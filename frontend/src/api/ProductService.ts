/**
 * Product Service - API calls cho Products
 */

import { apiClient } from "./ApiClient.js";
import type {
  Product,
  ProductListParams,
  ProductListResponse,
} from "../models/Product.js";

export const ProductService = {
  /**
   * Get all products with filters
   */
  async getAll(params: ProductListParams = {}): Promise<ProductListResponse> {
    const response = await apiClient.get<Product[]>(
      "/products",
      params as Record<string, string | number | boolean>,
    );
    return {
      products: response.data,
      pagination: response.pagination || {
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 1,
      },
    };
  },

  /**
   * Get featured products
   */
  async getFeatured(limit: number = 8): Promise<Product[]> {
    const response = await apiClient.get<Product[]>("/products", {
      featured: true,
      limit,
    });
    return response.data;
  },

  /**
   * Get new products
   */
  async getNew(limit: number = 8): Promise<Product[]> {
    const response = await apiClient.get<Product[]>("/products", {
      sort: "newest",
      limit,
    });
    return response.data;
  },

  /**
   * Get product by slug
   */
  async getBySlug(slug: string): Promise<Product> {
    const response = await apiClient.get<Product>(`/products/${slug}`);
    return response.data;
  },

  /**
   * Get product by ID
   */
  async getById(id: string): Promise<Product> {
    const response = await apiClient.get<Product>(`/products/id/${id}`);
    return response.data;
  },

  /**
   * Get products by category
   */
  async getByCategory(
    categoryId: string,
    params: ProductListParams = {},
  ): Promise<ProductListResponse> {
    const response = await apiClient.get<Product[]>("/products", {
      ...params,
      category_id: categoryId,
    } as Record<string, string | number | boolean>);
    return {
      products: response.data,
      pagination: response.pagination || {
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 1,
      },
    };
  },

  /**
   * Get products by brand
   */
  async getByBrand(
    brandId: string,
    params: ProductListParams = {},
  ): Promise<ProductListResponse> {
    const response = await apiClient.get<Product[]>("/products", {
      ...params,
      brand_id: brandId,
    } as Record<string, string | number | boolean>);
    return {
      products: response.data,
      pagination: response.pagination || {
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 1,
      },
    };
  },

  /**
   * Search products
   */
  async search(
    query: string,
    params: ProductListParams = {},
  ): Promise<ProductListResponse> {
    const response = await apiClient.get<Product[]>("/products", {
      ...params,
      q: query,
    } as Record<string, string | number | boolean>);
    return {
      products: response.data,
      pagination: response.pagination || {
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 1,
      },
    };
  },
};

export default ProductService;
