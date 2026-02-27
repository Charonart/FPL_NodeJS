import { Request, Response } from 'express';
import { AdminVariantModel } from '../models/AdminVariantModel';
import { successResponse, errorResponse } from '../utils/helpers';
import { z } from 'zod';

// Validation Schemas
export const createVariantSchema = z.object({
  body: z.object({
    sku: z.string().optional(),
    color: z.string().optional(),
    size: z.string().optional(),
    capacity: z.string().optional(),
    price_override: z.number().min(0).optional(),
    stock_quantity: z.number().int().min(0),
    is_active: z.boolean().optional()
  })
});

export const updateVariantSchema = z.object({
  body: z.object({
    sku: z.string().optional(),
    color: z.string().optional(),
    size: z.string().optional(),
    capacity: z.string().optional(),
    price_override: z.number().min(0).optional(),
    stock_quantity: z.number().int().min(0).optional(),
    is_active: z.boolean().optional()
  })
});

/**
 * AdminVariantController - Handles product variant CRUD
 */
export class AdminVariantController {

  /**
   * GET /api/v1/admin/products/:productId/variants
   */
  static async getVariants(req: Request, res: Response): Promise<void> {
    try {
      const { productId } = req.params;
      const variants = await AdminVariantModel.findByProductId(productId);
      successResponse(res, variants, 'Lấy danh sách biến thể thành công');
    } catch (error) {
      console.error('Error fetching variants:', error);
      errorResponse(res, 'Lỗi lấy danh sách biến thể', 500);
    }
  }

  /**
   * POST /api/v1/admin/products/:productId/variants
   */
  static async createVariant(req: Request, res: Response): Promise<void> {
    try {
      const { productId } = req.params;
      const variant = await AdminVariantModel.create({
        ...req.body,
        product_id: productId
      });
      successResponse(res, variant, 'Tạo biến thể thành công', 201);
    } catch (error: any) {
      console.error('Error creating variant:', error);
      if (error.code === '23505') {
        errorResponse(res, 'SKU đã tồn tại', 400);
        return;
      }
      errorResponse(res, 'Lỗi tạo biến thể', 500);
    }
  }

  /**
   * PUT /api/v1/admin/variants/:id
   */
  static async updateVariant(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const variant = await AdminVariantModel.update(id, req.body);

      if (!variant) {
        errorResponse(res, 'Biến thể không tồn tại', 404);
        return;
      }

      successResponse(res, variant, 'Cập nhật biến thể thành công');
    } catch (error: any) {
      console.error('Error updating variant:', error);
      if (error.code === '23505') {
        errorResponse(res, 'SKU đã tồn tại', 400);
        return;
      }
      errorResponse(res, 'Lỗi cập nhật biến thể', 500);
    }
  }

  /**
   * DELETE /api/v1/admin/variants/:id
   */
  static async deleteVariant(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const result = await AdminVariantModel.delete(id);

      if (!result) {
        errorResponse(res, 'Biến thể không tồn tại', 404);
        return;
      }

      successResponse(res, { id }, 'Xóa biến thể thành công');
    } catch (error) {
      console.error('Error deleting variant:', error);
      errorResponse(res, 'Lỗi xóa biến thể', 500);
    }
  }
}
