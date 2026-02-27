import { pool } from "../config/database";

export interface CartResponseItem {
  cart_item_id: string;
  productId: string; // Matching frontend CartItem
  name: string;
  price: number;
  image: string;
  quantity: number;
  slug: string;
}

export class CartModel {
  /**
   * Get or create a cart for a user
   */
  static async getOrCreateCart(userId: string): Promise<string> {
    const res = await pool.query(
      "SELECT id FROM carts WHERE user_id = $1 LIMIT 1",
      [userId],
    );
    if (res.rows.length > 0) return res.rows[0].id;

    const createRes = await pool.query(
      "INSERT INTO carts (user_id) VALUES ($1) RETURNING id",
      [userId],
    );
    return createRes.rows[0].id;
  }

  /**
   * Get all items in the user's cart
   */
  static async getCartItems(userId: string): Promise<CartResponseItem[]> {
    const cartId = await this.getOrCreateCart(userId);

    const query = `
      SELECT 
        ci.id as cart_item_id,
        p.id as "productId",
        p.name,
        p.price,
        (
          SELECT image_url FROM product_images pi 
          WHERE pi.product_id = p.id AND pi.is_primary = true 
          LIMIT 1
        ) as image,
        p.slug,
        ci.quantity
      FROM cart_items ci
      JOIN products p ON ci.product_id = p.id
      WHERE ci.cart_id = $1
    `;

    const result = await pool.query(query, [cartId]);
    return result.rows;
  }

  /**
   * Add an item to the cart
   */
  static async addItem(
    userId: string,
    productId: string,
    quantity: number,
  ): Promise<void> {
    const cartId = await this.getOrCreateCart(userId);

    // Check if the item already exists in the cart (ignoring variants for now based on frontend model)
    const existRow = await pool.query(
      `SELECT id, quantity FROM cart_items WHERE cart_id = $1 AND product_id = $2`,
      [cartId, productId],
    );

    if (existRow.rows.length > 0) {
      await pool.query(
        "UPDATE cart_items SET quantity = quantity + $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2",
        [quantity, existRow.rows[0].id],
      );
    } else {
      await pool.query(
        "INSERT INTO cart_items (cart_id, product_id, quantity) VALUES ($1, $2, $3)",
        [cartId, productId, quantity],
      );
    }

    // Update cart updated_at
    await pool.query(
      "UPDATE carts SET updated_at = CURRENT_TIMESTAMP WHERE id = $1",
      [cartId],
    );
  }

  /**
   * Update quantity of an item
   */
  static async updateQuantity(
    userId: string,
    productId: string,
    quantity: number,
  ): Promise<void> {
    const cartId = await this.getOrCreateCart(userId);

    if (quantity <= 0) {
      await this.removeItem(userId, productId);
    } else {
      await pool.query(
        `UPDATE cart_items SET quantity = $1, updated_at = CURRENT_TIMESTAMP WHERE cart_id = $2 AND product_id = $3`,
        [quantity, cartId, productId],
      );
    }

    await pool.query(
      "UPDATE carts SET updated_at = CURRENT_TIMESTAMP WHERE id = $1",
      [cartId],
    );
  }

  /**
   * Remove an item from the cart
   */
  static async removeItem(userId: string, productId: string): Promise<void> {
    const cartId = await this.getOrCreateCart(userId);
    await pool.query(
      `DELETE FROM cart_items WHERE cart_id = $1 AND product_id = $2`,
      [cartId, productId],
    );
    await pool.query(
      "UPDATE carts SET updated_at = CURRENT_TIMESTAMP WHERE id = $1",
      [cartId],
    );
  }

  /**
   * Clear all items in the cart
   */
  static async clearCart(userId: string): Promise<void> {
    const cartId = await this.getOrCreateCart(userId);
    await pool.query("DELETE FROM cart_items WHERE cart_id = $1", [cartId]);
    await pool.query(
      "UPDATE carts SET updated_at = CURRENT_TIMESTAMP WHERE id = $1",
      [cartId],
    );
  }
}
