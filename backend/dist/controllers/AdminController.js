"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminController = void 0;
const AdminModel_1 = require("../models/AdminModel");
const helpers_1 = require("../utils/helpers");
/**
 * AdminController - Handles admin dashboard API requests
 */
class AdminController {
    /**
     * GET /api/v1/admin/stats
     * Get dashboard statistics
     */
    static async getStats(req, res) {
        try {
            const stats = await AdminModel_1.AdminModel.getStats();
            (0, helpers_1.successResponse)(res, stats, 'Lấy thống kê thành công');
        }
        catch (error) {
            console.error('Error fetching admin stats:', error);
            (0, helpers_1.errorResponse)(res, 'Lỗi lấy thống kê', 500);
        }
    }
    /**
     * GET /api/v1/admin/orders/recent
     * Get recent orders
     */
    static async getRecentOrders(req, res) {
        try {
            const limit = parseInt(req.query.limit) || 10;
            const orders = await AdminModel_1.AdminModel.getRecentOrders(limit);
            (0, helpers_1.successResponse)(res, orders, 'Lấy đơn hàng gần đây thành công');
        }
        catch (error) {
            console.error('Error fetching recent orders:', error);
            (0, helpers_1.errorResponse)(res, 'Lỗi lấy đơn hàng', 500);
        }
    }
}
exports.AdminController = AdminController;
//# sourceMappingURL=AdminController.js.map