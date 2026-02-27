import { Request, Response } from "express";
import { AdminGiftModel } from "../models/AdminGiftModel";
import { successResponse, errorResponse } from "../utils/helpers";
import { z } from "zod";

// ============================================
// Validation Schemas
// ============================================

/** Schema for linking a gift to a product */
export const addGiftSchema = z.object({
  body: z.object({
    gift_id: z.string().uuid("Gift ID không hợp lệ"),
  }),
});

/** Schema for creating a new gift entity */
export const createGiftSchema = z.object({
  body: z.object({
    name: z.string().min(1, "Tên quà tặng là bắt buộc"),
    description: z.string().optional(),
    image_url: z.string().url().optional().or(z.literal("")),
    gift_type: z.enum(["product", "voucher", "custom"]).optional(),
    min_order_value: z.number().min(0).optional(),
    max_quantity_per_order: z.number().int().min(1).optional(),
    total_quantity: z.number().int().min(0).optional(),
    start_date: z.string().optional(),
    end_date: z.string().optional(),
    is_active: z.boolean().optional(),
  }),
});

/** Schema for updating an existing gift entity */
export const updateGiftSchema = z.object({
  body: z.object({
    name: z.string().min(1).optional(),
    description: z.string().optional(),
    image_url: z.string().url().optional().or(z.literal("")),
    gift_type: z.enum(["product", "voucher", "custom"]).optional(),
    min_order_value: z.number().min(0).optional(),
    max_quantity_per_order: z.number().int().min(1).optional(),
    total_quantity: z.number().int().min(0).optional(),
    remaining_quantity: z.number().int().min(0).optional(),
    start_date: z.string().optional(),
    end_date: z.string().optional(),
    is_active: z.boolean().optional(),
  }),
});

/**
 * AdminGiftController - Gift entity CRUD + product-gift associations
 */
export class AdminGiftController {
  // ============================================
  // Gift Entity CRUD
  // ============================================

  /**
   * GET /api/v1/admin/gifts/manage
   */
  static async getGiftsPaginated(req: Request, res: Response): Promise<void> {
    try {
      const pagination = {
        page: parseInt(req.query.page as string) || 1,
        limit: parseInt(req.query.limit as string) || 20,
      };
      const filters = {
        q: req.query.q as string,
        gift_type: req.query.gift_type as string,
        is_active:
          req.query.is_active === "true"
            ? true
            : req.query.is_active === "false"
              ? false
              : undefined,
      };

      if (pagination.limit > 100) pagination.limit = 100;

      const [gifts, total] = await Promise.all([
        AdminGiftModel.findAllPaginated(pagination, filters),
        AdminGiftModel.count(filters),
      ]);

      successResponse(res, gifts, "Lấy danh sách quà tặng thành công", 200, {
        total,
        page: pagination.page,
        limit: pagination.limit,
      });
    } catch (error) {
      console.error("Error fetching gifts paginated:", error);
      errorResponse(res, "Lỗi lấy danh sách quà tặng", 500);
    }
  }

  /**
   * GET /api/v1/admin/gifts/:id
   */
  static async getGift(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const gift = await AdminGiftModel.findById(id);

      if (!gift) {
        errorResponse(res, "Quà tặng không tồn tại", 404);
        return;
      }

      successResponse(res, gift, "Lấy chi tiết quà tặng thành công");
    } catch (error) {
      console.error("Error fetching gift:", error);
      errorResponse(res, "Lỗi lấy chi tiết quà tặng", 500);
    }
  }

  /**
   * POST /api/v1/admin/gifts/manage
   */
  static async createGift(req: Request, res: Response): Promise<void> {
    try {
      const gift = await AdminGiftModel.create(req.body);
      successResponse(res, gift, "Tạo quà tặng thành công", 201);
    } catch (error) {
      console.error("Error creating gift:", error);
      errorResponse(res, "Lỗi tạo quà tặng", 500);
    }
  }

  /**
   * PUT /api/v1/admin/gifts/:id
   */
  static async updateGift(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const gift = await AdminGiftModel.update(id, req.body);

      if (!gift) {
        errorResponse(res, "Quà tặng không tồn tại", 404);
        return;
      }

      successResponse(res, gift, "Cập nhật quà tặng thành công");
    } catch (error) {
      console.error("Error updating gift:", error);
      errorResponse(res, "Lỗi cập nhật quà tặng", 500);
    }
  }

  /**
   * DELETE /api/v1/admin/gifts/:id
   */
  static async deleteGift(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const result = await AdminGiftModel.delete(id);

      if (!result) {
        errorResponse(res, "Quà tặng không tồn tại", 404);
        return;
      }

      successResponse(res, { id }, "Xóa quà tặng thành công");
    } catch (error: any) {
      console.error("Error deleting gift:", error);
      if (error.message === "GIFT_HAS_PRODUCTS") {
        errorResponse(
          res,
          "Không thể xóa quà tặng đang được gắn với sản phẩm",
          400,
        );
        return;
      }
      errorResponse(res, "Lỗi xóa quà tặng", 500);
    }
  }

  // ============================================
  // Product–Gift Associations
  // ============================================

  /**
   * GET /api/v1/admin/products/:productId/gifts
   */
  static async getGifts(req: Request, res: Response): Promise<void> {
    try {
      const { productId } = req.params;
      const gifts = await AdminGiftModel.findByProductId(productId);
      successResponse(res, gifts, "Lấy danh sách quà tặng thành công");
    } catch (error) {
      console.error("Error fetching gifts:", error);
      errorResponse(res, "Lỗi lấy danh sách quà tặng", 500);
    }
  }

  /**
   * GET /api/v1/admin/gifts
   * Get all available gifts for product-gift selection dropdown
   */
  static async getAllGifts(req: Request, res: Response): Promise<void> {
    try {
      const gifts = await AdminGiftModel.findAllGifts();
      successResponse(res, gifts, "Lấy danh sách quà tặng thành công");
    } catch (error) {
      console.error("Error fetching all gifts:", error);
      errorResponse(res, "Lỗi lấy danh sách quà tặng", 500);
    }
  }

  /**
   * POST /api/v1/admin/products/:productId/gifts
   */
  static async addGift(req: Request, res: Response): Promise<void> {
    try {
      const { productId } = req.params;
      const { gift_id } = req.body;

      const link = await AdminGiftModel.addGift(productId, gift_id);
      successResponse(res, link, "Thêm quà tặng thành công", 201);
    } catch (error: any) {
      console.error("Error adding gift:", error);
      if (error.code === "23503") {
        errorResponse(res, "Sản phẩm hoặc quà tặng không tồn tại", 404);
        return;
      }
      errorResponse(res, "Lỗi thêm quà tặng", 500);
    }
  }

  /**
   * DELETE /api/v1/admin/products/:productId/gifts/:giftId
   */
  static async removeGift(req: Request, res: Response): Promise<void> {
    try {
      const { productId, giftId } = req.params;
      const result = await AdminGiftModel.removeGift(productId, giftId);

      if (!result) {
        errorResponse(res, "Liên kết quà tặng không tồn tại", 404);
        return;
      }

      successResponse(res, { productId, giftId }, "Xóa quà tặng thành công");
    } catch (error) {
      console.error("Error removing gift:", error);
      errorResponse(res, "Lỗi xóa quà tặng", 500);
    }
  }
}
