import { Request, Response } from 'express';
import { AdminImageModel } from '../models/AdminImageModel';
import { successResponse, errorResponse } from '../utils/helpers';
import { z } from 'zod';

// Validation Schemas
export const createImageSchema = z.object({
  body: z.object({
    image_url: z.string().url('URL hình ảnh không hợp lệ'),
    variant_id: z.string().uuid().optional(),
    is_primary: z.boolean().optional(),
    alt_text: z.string().optional(),
    display_order: z.number().int().min(0).optional()
  })
});

export const updateImageSchema = z.object({
  body: z.object({
    image_url: z.string().url().optional(),
    is_primary: z.boolean().optional(),
    alt_text: z.string().optional(),
    display_order: z.number().int().min(0).optional()
  })
});

/**
 * AdminImageController - Handles product image CRUD
 */
export class AdminImageController {

  /**
   * GET /api/v1/admin/products/:productId/images
   */
  static async getImages(req: Request, res: Response): Promise<void> {
    try {
      const { productId } = req.params;
      const images = await AdminImageModel.findByProductId(productId);
      successResponse(res, images, 'Lấy danh sách hình ảnh thành công');
    } catch (error) {
      console.error('Error fetching images:', error);
      errorResponse(res, 'Lỗi lấy danh sách hình ảnh', 500);
    }
  }

  /**
   * POST /api/v1/admin/products/:productId/images
   */
  static async createImage(req: Request, res: Response): Promise<void> {
    try {
      const { productId } = req.params;
      const image = await AdminImageModel.create({
        ...req.body,
        product_id: productId
      });
      successResponse(res, image, 'Thêm hình ảnh thành công', 201);
    } catch (error) {
      console.error('Error creating image:', error);
      errorResponse(res, 'Lỗi thêm hình ảnh', 500);
    }
  }

  /**
   * PUT /api/v1/admin/images/:id
   */
  static async updateImage(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const image = await AdminImageModel.update(id, req.body);

      if (!image) {
        errorResponse(res, 'Hình ảnh không tồn tại', 404);
        return;
      }

      successResponse(res, image, 'Cập nhật hình ảnh thành công');
    } catch (error) {
      console.error('Error updating image:', error);
      errorResponse(res, 'Lỗi cập nhật hình ảnh', 500);
    }
  }

  /**
   * DELETE /api/v1/admin/images/:id
   */
  static async deleteImage(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const result = await AdminImageModel.delete(id);

      if (!result) {
        errorResponse(res, 'Hình ảnh không tồn tại', 404);
        return;
      }

      successResponse(res, { id }, 'Xóa hình ảnh thành công');
    } catch (error) {
      console.error('Error deleting image:', error);
      errorResponse(res, 'Lỗi xóa hình ảnh', 500);
    }
  }

  /**
   * PUT /api/v1/admin/images/:id/primary
   */
  static async setPrimary(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const image = await AdminImageModel.setPrimary(id);

      if (!image) {
        errorResponse(res, 'Hình ảnh không tồn tại', 404);
        return;
      }

      successResponse(res, image, 'Đặt hình ảnh chính thành công');
    } catch (error) {
      console.error('Error setting primary image:', error);
      errorResponse(res, 'Lỗi đặt hình ảnh chính', 500);
    }
  }
}
