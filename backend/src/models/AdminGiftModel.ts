import { pool } from "../config/database";

/**
 * AdminGiftModel - Gift entity CRUD + product-gift associations
 */
export class AdminGiftModel {
  // ============================================
  // Gift Entity CRUD
  // ============================================

  /**
   * Get all gifts with pagination, search, and linked-product count
   */
  static async findAllPaginated(
    pagination: { page: number; limit: number },
    filters: { q?: string; is_active?: boolean; gift_type?: string },
  ) {
    const offset = (pagination.page - 1) * pagination.limit;
    const params: (string | number | boolean)[] = [];
    const conditions: string[] = [];
    let paramIndex = 1;

    if (filters.q) {
      conditions.push(`(g.name ILIKE $${paramIndex})`);
      params.push(`%${filters.q}%`);
      paramIndex++;
    }

    if (filters.is_active !== undefined) {
      conditions.push(`g.is_active = $${paramIndex++}`);
      params.push(filters.is_active);
    }

    if (filters.gift_type) {
      conditions.push(`g.gift_type = $${paramIndex++}`);
      params.push(filters.gift_type);
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const query = `
      SELECT g.*,
             COUNT(pg.product_id)::int AS product_count
      FROM gifts g
      LEFT JOIN product_gifts pg ON pg.gift_id = g.id
      ${whereClause}
      GROUP BY g.id
      ORDER BY g.created_at DESC
      LIMIT $${paramIndex++} OFFSET $${paramIndex}
    `;
    params.push(pagination.limit, offset);

    const result = await pool.query(query, params);
    return result.rows;
  }

  /**
   * Count gifts with filters
   */
  static async count(filters: {
    q?: string;
    is_active?: boolean;
    gift_type?: string;
  }) {
    const params: (string | boolean)[] = [];
    const conditions: string[] = [];
    let paramIndex = 1;

    if (filters.q) {
      conditions.push(`(name ILIKE $${paramIndex})`);
      params.push(`%${filters.q}%`);
      paramIndex++;
    }

    if (filters.is_active !== undefined) {
      conditions.push(`is_active = $${paramIndex++}`);
      params.push(filters.is_active);
    }

    if (filters.gift_type) {
      conditions.push(`gift_type = $${paramIndex++}`);
      params.push(filters.gift_type);
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const result = await pool.query(
      `SELECT COUNT(*) AS count FROM gifts ${whereClause}`,
      params,
    );
    return parseInt(result.rows[0].count);
  }

  /**
   * Get single gift by ID with linked-product count
   */
  static async findById(id: string) {
    const query = `
      SELECT g.*,
             COUNT(pg.product_id)::int AS product_count
      FROM gifts g
      LEFT JOIN product_gifts pg ON pg.gift_id = g.id
      WHERE g.id = $1
      GROUP BY g.id
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  /**
   * Create a new gift
   */
  static async create(data: {
    name: string;
    description?: string;
    image_url?: string;
    gift_type?: string;
    min_order_value?: number;
    max_quantity_per_order?: number;
    total_quantity?: number;
    remaining_quantity?: number;
    start_date?: string;
    end_date?: string;
    is_active?: boolean;
  }) {
    const query = `
      INSERT INTO gifts (
        name, description, image_url, gift_type,
        min_order_value, max_quantity_per_order,
        total_quantity, remaining_quantity,
        start_date, end_date, is_active
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
      RETURNING *
    `;
    const result = await pool.query(query, [
      data.name,
      data.description || null,
      data.image_url || null,
      data.gift_type || "product",
      data.min_order_value ?? 0,
      data.max_quantity_per_order ?? null,
      data.total_quantity ?? null,
      data.remaining_quantity ?? data.total_quantity ?? null,
      data.start_date || null,
      data.end_date || null,
      data.is_active ?? true,
    ]);
    return result.rows[0];
  }

  /**
   * Update a gift
   */
  static async update(id: string, data: Record<string, any>) {
    const allowedFields = [
      "name",
      "description",
      "image_url",
      "gift_type",
      "min_order_value",
      "max_quantity_per_order",
      "total_quantity",
      "remaining_quantity",
      "start_date",
      "end_date",
      "is_active",
    ];
    const updates: string[] = [];
    const params: any[] = [id];
    let paramIndex = 2;

    for (const [key, value] of Object.entries(data)) {
      if (allowedFields.includes(key) && value !== undefined) {
        updates.push(`${key} = $${paramIndex++}`);
        params.push(value);
      }
    }

    if (updates.length === 0) return null;

    updates.push(`updated_at = NOW()`);

    const query = `
      UPDATE gifts SET ${updates.join(", ")}
      WHERE id = $1
      RETURNING *
    `;
    const result = await pool.query(query, params);
    return result.rows[0] || null;
  }

  /**
   * Delete a gift (only if no products reference it)
   */
  static async delete(id: string) {
    const check = await pool.query(
      "SELECT COUNT(*) AS count FROM product_gifts WHERE gift_id = $1",
      [id],
    );
    if (parseInt(check.rows[0].count) > 0) {
      throw new Error("GIFT_HAS_PRODUCTS");
    }

    const result = await pool.query(
      "DELETE FROM gifts WHERE id = $1 RETURNING id",
      [id],
    );
    return result.rows[0] || null;
  }

  // ============================================
  // Product–Gift Associations
  // ============================================

  /**
   * Get all gifts linked to a product
   */
  static async findByProductId(productId: string) {
    const query = `
      SELECT g.*, pg.is_active AS link_active, pg.id AS link_id
      FROM product_gifts pg
      JOIN gifts g ON pg.gift_id = g.id
      WHERE pg.product_id = $1
      ORDER BY g.created_at DESC
    `;
    const result = await pool.query(query, [productId]);
    return result.rows;
  }

  /**
   * Get all available gifts (active, not expired, in stock)
   */
  static async findAllGifts() {
    const query = `
      SELECT * FROM gifts
      WHERE is_active = true
        AND (end_date IS NULL OR end_date > NOW())
        AND (remaining_quantity IS NULL OR remaining_quantity > 0)
      ORDER BY created_at DESC
    `;
    const result = await pool.query(query);
    return result.rows;
  }

  /**
   * Link a gift to a product
   */
  static async addGift(productId: string, giftId: string) {
    const existing = await pool.query(
      "SELECT id FROM product_gifts WHERE product_id = $1 AND gift_id = $2",
      [productId, giftId],
    );

    if (existing.rows.length > 0) {
      const result = await pool.query(
        "UPDATE product_gifts SET is_active = true WHERE product_id = $1 AND gift_id = $2 RETURNING *",
        [productId, giftId],
      );
      return result.rows[0];
    }

    const query = `
      INSERT INTO product_gifts (product_id, gift_id, is_active)
      VALUES ($1, $2, true)
      RETURNING *
    `;
    const result = await pool.query(query, [productId, giftId]);
    return result.rows[0];
  }

  /**
   * Remove a gift from a product
   */
  static async removeGift(productId: string, giftId: string) {
    const result = await pool.query(
      "DELETE FROM product_gifts WHERE product_id = $1 AND gift_id = $2 RETURNING id",
      [productId, giftId],
    );
    return result.rows[0] || null;
  }

  /**
   * Toggle gift link active status
   */
  static async toggleGiftActive(productId: string, giftId: string) {
    const result = await pool.query(
      `UPDATE product_gifts
       SET is_active = NOT is_active
       WHERE product_id = $1 AND gift_id = $2
       RETURNING *`,
      [productId, giftId],
    );
    return result.rows[0] || null;
  }
}
