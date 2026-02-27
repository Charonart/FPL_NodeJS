import { Request, Response } from "express";
import { AdminModel } from "../models/AdminModel";
import { successResponse, errorResponse } from "../utils/helpers";

/**
 * AdminController - Handles admin dashboard API requests
 */
export class AdminController {
  /**
   * GET /api/v1/admin/stats
   * Get full dashboard statistics including recentOrders and topProducts
   */
  static async getStats(req: Request, res: Response): Promise<void> {
    try {
      const stats = await AdminModel.getStats();
      successResponse(res, stats, "Lấy thống kê thành công");
    } catch (error) {
      console.error("Error fetching admin stats:", error);
      errorResponse(res, "Lỗi lấy thống kê", 500);
    }
  }

  /**
   * GET /api/v1/admin/orders/recent
   * Get recent orders (standalone endpoint)
   */
  static async getRecentOrders(req: Request, res: Response): Promise<void> {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const orders = await AdminModel.getRecentOrders(limit);
      successResponse(res, orders, "Lấy đơn hàng gần đây thành công");
    } catch (error) {
      console.error("Error fetching recent orders:", error);
      errorResponse(res, "Lỗi lấy đơn hàng", 500);
    }
  }
}
