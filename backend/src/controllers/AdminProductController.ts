import { Request, Response } from "express";
import { AdminProductModel } from "../models/AdminProductModel";
import { successResponse, errorResponse } from "../utils/helpers";
import { z } from "zod";

// Validation Schemas
export const createProductSchema = z.object({
  body: z.object({
    name: z.string().min(3, "Tên sản phẩm phải có ít nhất 3 ký tự"),
    price: z.number().min(0, "Giá phải lớn hơn hoặc bằng 0"),
    original_price: z.number().min(0).optional(),
    category_id: z.string().uuid().optional(),
    brand_id: z.string().uuid().optional(),
    description: z.string().optional(),
    short_description: z.string().optional(),
    sku: z.string().optional(),
    weight_grams: z.number().int().min(0).optional(),
    is_featured: z.boolean().optional(),
    is_new: z.boolean().optional(),
    is_active: z.boolean().optional(),
    meta_title: z.string().optional(),
    meta_description: z.string().optional(),
  }),
});

export const updateProductSchema = z.object({
  body: z.object({
    name: z.string().min(3).optional(),
    price: z.number().min(0).optional(),
    original_price: z.number().min(0).optional(),
    category_id: z.string().uuid().optional(),
    brand_id: z.string().uuid().optional(),
    description: z.string().optional(),
    short_description: z.string().optional(),
    sku: z.string().optional(),
    weight_grams: z.number().int().min(0).optional(),
    is_featured: z.boolean().optional(),
    is_new: z.boolean().optional(),
    is_active: z.boolean().optional(),
    meta_title: z.string().optional(),
    meta_description: z.string().optional(),
  }),
});

/**
 * AdminProductController - Handles product CRUD for admin
 */
export class AdminProductController {
  /**
   * GET /api/v1/admin/products
   */
  static async getProducts(req: Request, res: Response): Promise<void> {
    try {
      const pagination = {
        page: parseInt(req.query.page as string) || 1,
        limit: parseInt(req.query.limit as string) || 20,
      };
      const filters = {
        q: req.query.q as string,
        category_id: req.query.category_id as string,
        brand_id: req.query.brand_id as string,
        is_active:
          req.query.is_active === "true"
            ? true
            : req.query.is_active === "false"
              ? false
              : undefined,
      };

      if (pagination.limit > 100) pagination.limit = 100;

      const [rawProducts, total] = await Promise.all([
        AdminProductModel.findAll(pagination, filters),
        AdminProductModel.count(filters),
      ]);

      // Transform flat SQL rows into structured objects for frontend
      const products = rawProducts.map((p: any) => ({
        ...p,
        category: p.category_name ? { name: p.category_name } : null,
        brand: p.brand_name ? { name: p.brand_name } : null,
        images: p.primary_image_url
          ? [{ image_url: p.primary_image_url, is_primary: true }]
          : [],
      }));

      successResponse(res, products, "Lấy danh sách sản phẩm thành công", 200, {
        total,
        page: pagination.page,
        limit: pagination.limit,
      });
    } catch (error) {
      console.error("Error fetching products:", error);
      errorResponse(res, "Lỗi lấy danh sách sản phẩm", 500);
    }
  }

  /**
   * GET /api/v1/admin/products/:id
   */
  static async getProduct(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const raw = await AdminProductModel.findById(id);

      if (!raw) {
        errorResponse(res, "Sản phẩm không tồn tại", 404);
        return;
      }

      // Transform flat fields to nested objects
      const product = {
        ...raw,
        category: raw.category_name ? { name: raw.category_name } : null,
        brand: raw.brand_name ? { name: raw.brand_name } : null,
      };

      successResponse(res, product, "Lấy chi tiết sản phẩm thành công");
    } catch (error) {
      console.error("Error fetching product:", error);
      errorResponse(res, "Lỗi lấy chi tiết sản phẩm", 500);
    }
  }

  /**
   * POST /api/v1/admin/products
   */
  static async createProduct(req: Request, res: Response): Promise<void> {
    try {
      const product = await AdminProductModel.create(req.body);
      successResponse(res, product, "Tạo sản phẩm thành công", 201);
    } catch (error: any) {
      console.error("Error creating product:", error);
      if (error.code === "23505") {
        errorResponse(res, "Slug hoặc SKU đã tồn tại", 400);
        return;
      }
      errorResponse(res, "Lỗi tạo sản phẩm", 500);
    }
  }

  /**
   * PUT /api/v1/admin/products/:id
   */
  static async updateProduct(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const product = await AdminProductModel.update(id, req.body);

      if (!product) {
        errorResponse(res, "Sản phẩm không tồn tại", 404);
        return;
      }

      successResponse(res, product, "Cập nhật sản phẩm thành công");
    } catch (error: any) {
      console.error("Error updating product:", error);
      if (error.code === "23505") {
        errorResponse(res, "Slug hoặc SKU đã tồn tại", 400);
        return;
      }
      errorResponse(res, "Lỗi cập nhật sản phẩm", 500);
    }
  }

  /**
   * DELETE /api/v1/admin/products/:id
   */
  static async deleteProduct(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const result = await AdminProductModel.delete(id);

      if (!result) {
        errorResponse(res, "Sản phẩm không tồn tại", 404);
        return;
      }

      successResponse(res, { id }, "Xóa sản phẩm thành công");
    } catch (error) {
      console.error("Error deleting product:", error);
      errorResponse(res, "Lỗi xóa sản phẩm", 500);
    }
  }
}
