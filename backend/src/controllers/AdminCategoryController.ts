import { Request, Response } from "express";
import { AdminCategoryModel } from "../models/AdminCategoryModel";
import { successResponse, errorResponse } from "../utils/helpers";
import { z } from "zod";

// Validation schemas
export const createCategorySchema = z.object({
  body: z.object({
    name: z.string().min(1, "Tên danh mục là bắt buộc"),
    slug: z.string().optional(),
    icon_name: z.string().optional(),
    show_on_home: z.boolean().optional(),
    priority: z.number().int().min(0).optional(),
    is_active: z.boolean().optional(),
  }),
});

export const updateCategorySchema = z.object({
  body: z.object({
    name: z.string().min(1).optional(),
    slug: z.string().optional(),
    icon_name: z.string().optional(),
    show_on_home: z.boolean().optional(),
    priority: z.number().int().min(0).optional(),
    is_active: z.boolean().optional(),
  }),
});

/**
 * AdminCategoryController - Handles category CRUD for admin
 */
export class AdminCategoryController {
  /**
   * GET /api/v1/admin/categories
   */
  static async getCategories(req: Request, res: Response): Promise<void> {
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

      const [categories, total] = await Promise.all([
        AdminCategoryModel.findAll(pagination, filters),
        AdminCategoryModel.count(filters),
      ]);

      successResponse(
        res,
        categories,
        "Lấy danh sách danh mục thành công",
        200,
        {
          total,
          page: pagination.page,
          limit: pagination.limit,
        },
      );
    } catch (error) {
      console.error("Error fetching categories:", error);
      errorResponse(res, "Lỗi lấy danh sách danh mục", 500);
    }
  }

  /**
   * GET /api/v1/admin/categories/:id
   */
  static async getCategory(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const category = await AdminCategoryModel.findById(id);

      if (!category) {
        errorResponse(res, "Danh mục không tồn tại", 404);
        return;
      }

      successResponse(res, category, "Lấy chi tiết danh mục thành công");
    } catch (error) {
      console.error("Error fetching category:", error);
      errorResponse(res, "Lỗi lấy chi tiết danh mục", 500);
    }
  }

  /**
   * POST /api/v1/admin/categories
   */
  static async createCategory(req: Request, res: Response): Promise<void> {
    try {
      const category = await AdminCategoryModel.create(req.body);
      successResponse(res, category, "Tạo danh mục thành công", 201);
    } catch (error: any) {
      console.error("Error creating category:", error);
      if (error.code === "23505") {
        errorResponse(res, "Slug danh mục đã tồn tại", 400);
        return;
      }
      errorResponse(res, "Lỗi tạo danh mục", 500);
    }
  }

  /**
   * PUT /api/v1/admin/categories/:id
   */
  static async updateCategory(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const category = await AdminCategoryModel.update(id, req.body);

      if (!category) {
        errorResponse(res, "Danh mục không tồn tại", 404);
        return;
      }

      successResponse(res, category, "Cập nhật danh mục thành công");
    } catch (error: any) {
      console.error("Error updating category:", error);
      if (error.code === "23505") {
        errorResponse(res, "Slug danh mục đã tồn tại", 400);
        return;
      }
      errorResponse(res, "Lỗi cập nhật danh mục", 500);
    }
  }

  /**
   * DELETE /api/v1/admin/categories/:id
   */
  static async deleteCategory(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const result = await AdminCategoryModel.delete(id);

      if (!result) {
        errorResponse(res, "Danh mục không tồn tại", 404);
        return;
      }

      successResponse(res, { id }, "Xóa danh mục thành công");
    } catch (error: any) {
      console.error("Error deleting category:", error);
      if (error.message === "CATEGORY_HAS_PRODUCTS") {
        errorResponse(res, "Không thể xóa danh mục đang có sản phẩm", 400);
        return;
      }
      errorResponse(res, "Lỗi xóa danh mục", 500);
    }
  }
}
