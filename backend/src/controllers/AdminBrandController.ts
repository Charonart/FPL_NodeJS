import { Request, Response } from "express";
import { AdminBrandModel } from "../models/AdminBrandModel";
import { successResponse, errorResponse } from "../utils/helpers";
import { z } from "zod";

// Validation schemas
export const createBrandSchema = z.object({
  body: z.object({
    name: z.string().min(1, "Tên thương hiệu là bắt buộc"),
    slug: z.string().optional(),
    logo_url: z.string().url().optional(),
    featured: z.boolean().optional(),
    is_active: z.boolean().optional(),
  }),
});

export const updateBrandSchema = z.object({
  body: z.object({
    name: z.string().min(1).optional(),
    slug: z.string().optional(),
    logo_url: z.string().url().optional().or(z.literal("")),
    featured: z.boolean().optional(),
    is_active: z.boolean().optional(),
  }),
});

/**
 * AdminBrandController - Handles brand CRUD for admin
 */
export class AdminBrandController {
  /**
   * GET /api/v1/admin/brands
   */
  static async getBrands(req: Request, res: Response): Promise<void> {
    try {
      const pagination = {
        page: parseInt(req.query.page as string) || 1,
        limit: parseInt(req.query.limit as string) || 20,
      };
      const filters = {
        q: req.query.q as string,
        is_active:
          req.query.is_active === "true"
            ? true
            : req.query.is_active === "false"
              ? false
              : undefined,
      };

      if (pagination.limit > 100) pagination.limit = 100;

      const [brands, total] = await Promise.all([
        AdminBrandModel.findAll(pagination, filters),
        AdminBrandModel.count(filters),
      ]);

      successResponse(
        res,
        brands,
        "Lấy danh sách thương hiệu thành công",
        200,
        {
          total,
          page: pagination.page,
          limit: pagination.limit,
        },
      );
    } catch (error) {
      console.error("Error fetching brands:", error);
      errorResponse(res, "Lỗi lấy danh sách thương hiệu", 500);
    }
  }

  /**
   * GET /api/v1/admin/brands/:id
   */
  static async getBrand(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const brand = await AdminBrandModel.findById(id);

      if (!brand) {
        errorResponse(res, "Thương hiệu không tồn tại", 404);
        return;
      }

      successResponse(res, brand, "Lấy chi tiết thương hiệu thành công");
    } catch (error) {
      console.error("Error fetching brand:", error);
      errorResponse(res, "Lỗi lấy chi tiết thương hiệu", 500);
    }
  }

  /**
   * POST /api/v1/admin/brands
   */
  static async createBrand(req: Request, res: Response): Promise<void> {
    try {
      const brand = await AdminBrandModel.create(req.body);
      successResponse(res, brand, "Tạo thương hiệu thành công", 201);
    } catch (error: any) {
      console.error("Error creating brand:", error);
      if (error.code === "23505") {
        errorResponse(res, "Slug thương hiệu đã tồn tại", 400);
        return;
      }
      errorResponse(res, "Lỗi tạo thương hiệu", 500);
    }
  }

  /**
   * PUT /api/v1/admin/brands/:id
   */
  static async updateBrand(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const brand = await AdminBrandModel.update(id, req.body);

      if (!brand) {
        errorResponse(res, "Thương hiệu không tồn tại", 404);
        return;
      }

      successResponse(res, brand, "Cập nhật thương hiệu thành công");
    } catch (error: any) {
      console.error("Error updating brand:", error);
      if (error.code === "23505") {
        errorResponse(res, "Slug thương hiệu đã tồn tại", 400);
        return;
      }
      errorResponse(res, "Lỗi cập nhật thương hiệu", 500);
    }
  }

  /**
   * DELETE /api/v1/admin/brands/:id
   */
  static async deleteBrand(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const result = await AdminBrandModel.delete(id);

      if (!result) {
        errorResponse(res, "Thương hiệu không tồn tại", 404);
        return;
      }

      successResponse(res, { id }, "Xóa thương hiệu thành công");
    } catch (error: any) {
      console.error("Error deleting brand:", error);
      if (error.message === "BRAND_HAS_PRODUCTS") {
        errorResponse(res, "Không thể xóa thương hiệu đang có sản phẩm", 400);
        return;
      }
      errorResponse(res, "Lỗi xóa thương hiệu", 500);
    }
  }
}
