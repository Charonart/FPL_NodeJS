"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminModel = void 0;
const database_1 = require("../config/database");
/**
 * AdminModel - Database operations for Admin Dashboard
 */
class AdminModel {
    /**
     * Get dashboard statistics
     */
    static async getStats() {
        const [totalUsers, totalOrders, revenueResult, lowStock] = await Promise.all([
            database_1.pool.query('SELECT COUNT(*) as count FROM users WHERE is_active = true'),
            database_1.pool.query('SELECT COUNT(*) as count FROM orders'),
            database_1.pool.query("SELECT COALESCE(SUM(total_amount), 0) as total FROM orders WHERE status = 'delivered'"),
            database_1.pool.query('SELECT COUNT(*) as count FROM product_variants WHERE stock_quantity < 10')
        ]);
        return {
            users: parseInt(totalUsers.rows[0].count),
            orders: parseInt(totalOrders.rows[0].count),
            revenue: parseFloat(revenueResult.rows[0].total),
            low_stock_products: parseInt(lowStock.rows[0].count)
        };
    }
    /**
     * Get recent orders for admin dashboard
     */
    static async getRecentOrders(limit = 10) {
        const query = `
      SELECT o.*, u.email, u.full_name
      FROM orders o
      LEFT JOIN users u ON o.user_id = u.id
      ORDER BY o.created_at DESC
      LIMIT $1
    `;
        const result = await database_1.pool.query(query, [limit]);
        return result.rows;
    }
}
exports.AdminModel = AdminModel;
//# sourceMappingURL=AdminModel.js.map