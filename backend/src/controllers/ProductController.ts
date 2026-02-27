import { Request, Response } from "express";
import { ProductModel } from "../models/ProductModel";
import { successResponse, errorResponse } from "../utils/helpers";

/**
 * ProductController - Handles product-related API requests
 */
export class ProductController {
  /**
   * GET /api/v1/products
   * Get products with filters and pagination
   * Query params: q, category, brand, sort, limit, page, featured, new
   */
  static async getProducts(req: Request, res: Response): Promise<void> {
    try {
      // Parse query params
      const filters = {
        q: req.query.q as string,
        category: req.query.category as string,
        brand: req.query.brand as string,
        sort: req.query.sort as string,
        is_featured: req.query.featured === "true",
        is_new: req.query.new === "true",
      };

      const pagination = {
        page: parseInt(req.query.page as string) || 1,
        limit: parseInt(req.query.limit as string) || 10,
      };

      // Limit max items per page
      if (pagination.limit > 100) {
        pagination.limit = 100;
      }

      // Fetch products and total count
      const [products, total] = await Promise.all([
        ProductModel.findAll(filters, pagination),
        ProductModel.count(filters),
      ]);

      successResponse(res, products, "Lấy danh sách sản phẩm thành công", 200, {
        total,
        page: pagination.page,
        limit: pagination.limit,
      });
    } catch (error) {
      console.error("Error fetching products:", error);
      errorResponse(res, "Failed to fetch products", 500);
    }
  }

  /**
   * GET /api/v1/products/id/:id
   * Get single product by ID
   */
  static async getProductById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const product = await ProductModel.findById(id);

      if (!product) {
        errorResponse(res, "Product not found", 404);
        return;
      }

      successResponse(res, product, "Lấy chi tiết sản phẩm thành công");
    } catch (error) {
      console.error("Error fetching product by ID:", error);
      errorResponse(res, "Failed to fetch product", 500);
    }
  }

  /**
   * GET /api/v1/products/:slug
   * Get single product by slug
   */
  static async getProductBySlug(req: Request, res: Response): Promise<void> {
    try {
      const { slug } = req.params;
      const product = await ProductModel.findBySlug(slug);

      if (!product) {
        errorResponse(res, "Product not found", 404);
        return;
      }

      successResponse(res, product, "Lấy chi tiết sản phẩm thành công");
    } catch (error) {
      console.error("Error fetching product:", error);
      errorResponse(res, "Failed to fetch product", 500);
    }
  }
}
