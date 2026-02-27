import { pool } from "../config/database";

export interface OrderItemInput {
  product_id: string;
  variant_id?: string;
  product_name: string;
  variant_info?: any;
  sku?: string;
  unit_price: number;
  quantity: number;
  total_price: number;
}

export interface CreateOrderInput {
  user_id: string;
  order_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  shipping_address: any;
  subtotal: number;
  shipping_fee?: number;
  discount_amount?: number;
  total_amount: number;
  customer_note?: string;
  shipping_method?: string;
  payment_method: string;
  items: OrderItemInput[];
}

export class OrderModel {
  /**
   * Create a new order with items and payment record, and clear cart
   */
  async createOrder(data: CreateOrderInput) {
    const client = await pool.connect();
    try {
      await client.query("BEGIN");

      // 1. Insert into orders table
      const orderQuery = `
        INSERT INTO orders (
          order_number, user_id, customer_name, customer_email,
          customer_phone, shipping_address, subtotal, shipping_fee,
          discount_amount, total_amount, customer_note, shipping_method, status
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, 'pending')
        RETURNING id, order_number, total_amount, created_at
      `;
      const orderValues = [
        data.order_number,
        data.user_id,
        data.customer_name,
        data.customer_email,
        data.customer_phone,
        data.shipping_address, // jsonb
        data.subtotal,
        data.shipping_fee || 0,
        data.discount_amount || 0,
        data.total_amount,
        data.customer_note || null,
        data.shipping_method || null,
      ];
      const orderResult = await client.query(orderQuery, orderValues);
      const newOrder = orderResult.rows[0];
      const orderId = newOrder.id;

      // 2. Insert into order_items table
      for (const item of data.items) {
        const itemQuery = `
          INSERT INTO order_items (
            order_id, product_id, variant_id, product_name,
            variant_info, sku, unit_price, quantity, total_price
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        `;
        const itemValues = [
          orderId,
          item.product_id,
          item.variant_id || null,
          item.product_name,
          item.variant_info || null, // jsonb
          item.sku || null,
          item.unit_price,
          item.quantity,
          item.total_price,
        ];
        await client.query(itemQuery, itemValues);

        // Bonus: Deduct product stock (if we want to be complete)
        // Ignoring for now to stick to basic flow, or implement simple stock deduction
        // await client.query("UPDATE products SET stock_quantity = GREATEST(stock_quantity - $1, 0) WHERE id = $2", [item.quantity, item.product_id]);
      }

      // 3. Insert into payments table
      const paymentQuery = `
        INSERT INTO payments (order_id, method, amount, status)
        VALUES ($1, $2, $3, 'pending')
      `;
      const paymentValues = [orderId, data.payment_method, data.total_amount];
      await client.query(paymentQuery, paymentValues);

      // 4. Clear cart_items for this user
      // First find cart_id
      const cartResult = await client.query(
        "SELECT id FROM carts WHERE user_id = $1",
        [data.user_id],
      );
      if (cartResult.rows.length > 0) {
        const cartId = cartResult.rows[0].id;
        await client.query("DELETE FROM cart_items WHERE cart_id = $1", [
          cartId,
        ]);
      }

      await client.query("COMMIT");
      return newOrder;
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  /**
   * Get all orders for a specific user
   */
  async getUserOrders(userId: string) {
    const query = `
      SELECT o.id, o.order_number, o.total_amount, o.status, o.created_at,
             (SELECT COUNT(*) FROM order_items oi WHERE oi.order_id = o.id) as item_count
      FROM orders o
      WHERE o.user_id = $1
      ORDER BY o.created_at DESC
    `;
    const result = await pool.query(query, [userId]);
    return result.rows;
  }

  /**
   * Get specific order details for a user
   */
  async getUserOrderById(userId: string, orderId: string) {
    const orderQuery = `
      SELECT o.*, p.method as payment_method, p.status as payment_status
      FROM orders o
      LEFT JOIN payments p ON p.order_id = o.id
      WHERE o.id = $1 AND o.user_id = $2
    `;
    const orderResult = await pool.query(orderQuery, [orderId, userId]);

    if (orderResult.rows.length === 0) return null;
    const order = orderResult.rows[0];

    const itemsQuery = `
      SELECT oi.*, pi.image_url as product_image
      FROM order_items oi
      LEFT JOIN product_images pi ON pi.product_id = oi.product_id AND pi.is_primary = true
      WHERE oi.order_id = $1
      ORDER BY oi.created_at ASC
    `;
    const itemsResult = await pool.query(itemsQuery, [orderId]);

    order.items = itemsResult.rows;
    return order;
  }
}

export default new OrderModel();
