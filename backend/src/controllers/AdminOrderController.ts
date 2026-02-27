import { Request, Response } from "express";
import { AdminOrderModel } from "../models/AdminOrderModel";
import { successResponse, errorResponse } from "../utils/helpers";
import { z } from "zod";

// Validation schema for status update
export const updateOrderStatusSchema = z.object({
  body: z.object({
    status: z.enum(
      [
        "pending",
        "confirmed",
        "processing",
        "shipped",
        "delivered",
        "cancelled",
        "returned",
      ],
      {
        message: "Trạng thái đơn hàng không hợp lệ",
      },
    ),
  }),
});

/**
 * AdminOrderController - Handles order management for admin
 */
export class AdminOrderController {
  /**
   * GET /api/v1/admin/orders
   * List orders with pagination and optional status filter
   */
  static async getOrders(req: Request, res: Response): Promise<void> {
    try {
      const pagination = {
        page: parseInt(req.query.page as string) || 1,
        limit: parseInt(req.query.limit as string) || 15,
      };
      const filters = {
        status: req.query.status as string,
        q: req.query.q as string,
      };

      if (pagination.limit > 100) pagination.limit = 100;

      const [orders, total] = await Promise.all([
        AdminOrderModel.findAll(pagination, filters),
        AdminOrderModel.count(filters),
      ]);

      successResponse(res, orders, "Lấy danh sách đơn hàng thành công", 200, {
        total,
        page: pagination.page,
        limit: pagination.limit,
      });
    } catch (error) {
      console.error("Error fetching orders:", error);
      errorResponse(res, "Lỗi lấy danh sách đơn hàng", 500);
    }
  }

  /**
   * GET /api/v1/admin/orders/:id
   * Get single order with items detail
   */
  static async getOrder(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const order = await AdminOrderModel.findById(id);

      if (!order) {
        errorResponse(res, "Đơn hàng không tồn tại", 404);
        return;
      }

      successResponse(res, order, "Lấy chi tiết đơn hàng thành công");
    } catch (error) {
      console.error("Error fetching order:", error);
      errorResponse(res, "Lỗi lấy chi tiết đơn hàng", 500);
    }
  }

  /**
   * PATCH /api/v1/admin/orders/:id
   * Update order status
   */
  static async updateOrderStatus(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const order = await AdminOrderModel.updateStatus(id, status);

      if (!order) {
        errorResponse(res, "Đơn hàng không tồn tại", 404);
        return;
      }

      successResponse(res, order, "Cập nhật trạng thái đơn hàng thành công");
    } catch (error) {
      console.error("Error updating order status:", error);
      errorResponse(res, "Lỗi cập nhật trạng thái đơn hàng", 500);
    }
  }
}
