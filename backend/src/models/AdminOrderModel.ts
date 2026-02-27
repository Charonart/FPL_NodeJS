import { pool } from "../config/database";

/**
 * AdminOrderModel - Database operations for Admin Order Management
 */
export class AdminOrderModel {
  /**
   * Get all orders with pagination and filters
   */
  static async findAll(
    pagination: { page: number; limit: number },
    filters: { status?: string; q?: string },
  ) {
    const offset = (pagination.page - 1) * pagination.limit;
    const params: (string | number)[] = [];
    const conditions: string[] = [];
    let paramIndex = 1;

    if (filters.status) {
      conditions.push(`o.status = $${paramIndex++}`);
      params.push(filters.status);
    }

    if (filters.q) {
      conditions.push(
        `(o.order_number ILIKE $${paramIndex} OR u.full_name ILIKE $${paramIndex} OR u.email ILIKE $${paramIndex})`,
      );
      params.push(`%${filters.q}%`);
      paramIndex++;
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const query = `
      SELECT o.id, o.order_number, o.user_id, o.customer_name, o.customer_email,
             o.customer_phone, o.shipping_address, o.subtotal, o.shipping_fee,
             o.discount_amount, o.total_amount, o.status, o.shipping_method,
             o.tracking_number, o.estimated_delivery, o.delivered_at,
             o.customer_note, o.created_at, o.updated_at,
             COALESCE(u.full_name, u.email) as user_name,
             u.email as user_email,
             p.method as payment_method,
             p.status as payment_status
      FROM orders o
      LEFT JOIN users u ON o.user_id = u.id
      LEFT JOIN payments p ON p.order_id = o.id
      ${whereClause}
      ORDER BY o.created_at DESC
      LIMIT $${paramIndex++} OFFSET $${paramIndex}
    `;
    params.push(pagination.limit, offset);

    const result = await pool.query(query, params);
    return result.rows;
  }

  /**
   * Count orders with filters
   */
  static async count(filters: { status?: string; q?: string }) {
    const params: string[] = [];
    const conditions: string[] = [];
    let paramIndex = 1;

    if (filters.status) {
      conditions.push(`o.status = $${paramIndex++}`);
      params.push(filters.status);
    }

    if (filters.q) {
      conditions.push(
        `(o.order_number ILIKE $${paramIndex} OR u.full_name ILIKE $${paramIndex} OR u.email ILIKE $${paramIndex})`,
      );
      params.push(`%${filters.q}%`);
      paramIndex++;
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const query = `
      SELECT COUNT(*) as count
      FROM orders o
      LEFT JOIN users u ON o.user_id = u.id
      ${whereClause}
    `;

    const result = await pool.query(query, params);
    return parseInt(result.rows[0].count);
  }

  /**
   * Get single order by ID with order items
   */
  static async findById(id: string) {
    // Get order
    const orderQuery = `
      SELECT o.*,
             COALESCE(u.full_name, u.email) as user_name,
             u.email as user_email,
             p.method as payment_method,
             p.status as payment_status
      FROM orders o
      LEFT JOIN users u ON o.user_id = u.id
      LEFT JOIN payments p ON p.order_id = o.id
      WHERE o.id = $1
    `;
    const orderResult = await pool.query(orderQuery, [id]);

    if (orderResult.rows.length === 0) return null;

    // Get order items
    const itemsQuery = `
      SELECT oi.id, oi.product_name, oi.variant_info, oi.sku,
             oi.unit_price as price, oi.quantity,
             oi.total_price as subtotal,
             pi.image_url as product_image
      FROM order_items oi
      LEFT JOIN product_images pi ON pi.product_id = oi.product_id AND pi.is_primary = true
      WHERE oi.order_id = $1
      ORDER BY oi.created_at
    `;
    const itemsResult = await pool.query(itemsQuery, [id]);

    const order = orderResult.rows[0];

    // Format shipping_address as string if it's JSONB
    let shippingAddress = order.shipping_address;
    if (typeof shippingAddress === "object" && shippingAddress !== null) {
      const addr = shippingAddress;
      shippingAddress = [
        addr.address_line1,
        addr.ward,
        addr.district,
        addr.city,
        addr.province,
      ]
        .filter(Boolean)
        .join(", ");
    }

    return {
      ...order,
      shipping_address: shippingAddress,
      items: itemsResult.rows,
    };
  }

  /**
   * Update order status
   */
  static async updateStatus(id: string, status: string) {
    const updates: string[] = ["status = $2", "updated_at = CURRENT_TIMESTAMP"];
    const params: (string | null)[] = [id, status];

    // Auto-set delivered_at when status changes to 'delivered'
    if (status === "delivered") {
      updates.push("delivered_at = CURRENT_TIMESTAMP");
    }

    const query = `
      UPDATE orders
      SET ${updates.join(", ")}
      WHERE id = $1
      RETURNING *
    `;

    const result = await pool.query(query, params);
    return result.rows[0] || null;
  }
}
