import { pool } from "../config/database";

/**
 * AdminModel - Database operations for Admin Dashboard
 */
export class AdminModel {
  /**
   * Get full dashboard statistics
   * Returns: totalProducts, totalOrders, totalRevenue, totalUsers, recentOrders, topProducts
   */
  static async getStats() {
    const [
      totalUsers,
      totalOrders,
      totalProducts,
      revenueResult,
      lowStock,
      recentOrders,
      topProducts,
    ] = await Promise.all([
      pool.query("SELECT COUNT(*) as count FROM users WHERE is_active = true"),
      pool.query("SELECT COUNT(*) as count FROM orders"),
      pool.query("SELECT COUNT(*) as count FROM products"),
      pool.query(
        "SELECT COALESCE(SUM(total_amount), 0) as total FROM orders WHERE status = 'delivered'",
      ),
      pool.query(
        "SELECT COUNT(*) as count FROM product_variants WHERE stock_quantity < 10",
      ),
      // Recent orders with user info
      pool.query(`
        SELECT o.id, o.order_number, o.total_amount, o.status, o.created_at,
               COALESCE(u.full_name, u.email) as user_name
        FROM orders o
        LEFT JOIN users u ON o.user_id = u.id
        ORDER BY o.created_at DESC
        LIMIT 10
      `),
      // Top products by sold count
      pool.query(`
        SELECT p.id, p.name, p.sold_count,
               (p.sold_count * p.price) as revenue
        FROM products p
        WHERE p.is_active = true AND p.sold_count > 0
        ORDER BY p.sold_count DESC
        LIMIT 10
      `),
    ]);

    return {
      totalProducts: parseInt(totalProducts.rows[0].count),
      totalOrders: parseInt(totalOrders.rows[0].count),
      totalRevenue: parseFloat(revenueResult.rows[0].total),
      totalUsers: parseInt(totalUsers.rows[0].count),
      lowStockProducts: parseInt(lowStock.rows[0].count),
      recentOrders: recentOrders.rows,
      topProducts: topProducts.rows,
    };
  }

  /**
   * Get recent orders for admin dashboard (standalone)
   */
  static async getRecentOrders(limit: number = 10) {
    const query = `
      SELECT o.*, u.email, u.full_name
      FROM orders o
      LEFT JOIN users u ON o.user_id = u.id
      ORDER BY o.created_at DESC
      LIMIT $1
    `;
    const result = await pool.query(query, [limit]);
    return result.rows;
  }
}
