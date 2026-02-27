import { pool } from "../config/database";
import { slugify } from "../utils/helpers";

/**
 * AdminCategoryModel - Database operations for Admin Category Management
 */
export class AdminCategoryModel {
  /**
   * Get all categories with pagination, search, and product count
   */
  static async findAll(
    pagination: { page: number; limit: number },
    filters: { q?: string; is_active?: boolean },
  ) {
    const offset = (pagination.page - 1) * pagination.limit;
    const params: (string | number | boolean)[] = [];
    const conditions: string[] = [];
    let paramIndex = 1;

    if (filters.q) {
      conditions.push(
        `(c.name ILIKE $${paramIndex} OR c.slug ILIKE $${paramIndex})`,
      );
      params.push(`%${filters.q}%`);
      paramIndex++;
    }

    if (filters.is_active !== undefined) {
      conditions.push(`c.is_active = $${paramIndex++}`);
      params.push(filters.is_active);
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const query = `
      SELECT c.*,
             COUNT(p.id)::int as product_count
      FROM categories c
      LEFT JOIN products p ON p.category_id = c.id AND p.is_active = true
      ${whereClause}
      GROUP BY c.id
      ORDER BY c.priority DESC, c.name ASC
      LIMIT $${paramIndex++} OFFSET $${paramIndex}
    `;
    params.push(pagination.limit, offset);

    const result = await pool.query(query, params);
    return result.rows;
  }

  /**
   * Count categories with filters
   */
  static async count(filters: { q?: string; is_active?: boolean }) {
    const params: (string | boolean)[] = [];
    const conditions: string[] = [];
    let paramIndex = 1;

    if (filters.q) {
      conditions.push(
        `(name ILIKE $${paramIndex} OR slug ILIKE $${paramIndex})`,
      );
      params.push(`%${filters.q}%`);
      paramIndex++;
    }

    if (filters.is_active !== undefined) {
      conditions.push(`is_active = $${paramIndex++}`);
      params.push(filters.is_active);
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const result = await pool.query(
      `SELECT COUNT(*) as count FROM categories ${whereClause}`,
      params,
    );
    return parseInt(result.rows[0].count);
  }

  /**
   * Get single category by ID
   */
  static async findById(id: string) {
    const query = `
      SELECT c.*,
             COUNT(p.id)::int as product_count
      FROM categories c
      LEFT JOIN products p ON p.category_id = c.id
      WHERE c.id = $1
      GROUP BY c.id
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  /**
   * Create a new category
   */
  static async create(data: {
    name: string;
    slug?: string;
    icon_name?: string;
    show_on_home?: boolean;
    priority?: number;
    is_active?: boolean;
  }) {
    const slug = data.slug || slugify(data.name);
    const query = `
      INSERT INTO categories (name, slug, icon_name, show_on_home, priority, is_active)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;
    const result = await pool.query(query, [
      data.name,
      slug,
      data.icon_name || null,
      data.show_on_home ?? false,
      data.priority ?? 0,
      data.is_active ?? true,
    ]);
    return result.rows[0];
  }

  /**
   * Update a category
   */
  static async update(id: string, data: Record<string, any>) {
    const allowedFields = [
      "name",
      "slug",
      "icon_name",
      "show_on_home",
      "priority",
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

    // Auto-generate slug if name changed but slug not provided
    if (data.name && !data.slug) {
      updates.push(`slug = $${paramIndex++}`);
      params.push(slugify(data.name));
    }

    if (updates.length === 0) return null;

    const query = `
      UPDATE categories SET ${updates.join(", ")}
      WHERE id = $1
      RETURNING *
    `;
    const result = await pool.query(query, params);
    return result.rows[0] || null;
  }

  /**
   * Delete a category (only if no products reference it)
   */
  static async delete(id: string) {
    // Check for products first
    const check = await pool.query(
      "SELECT COUNT(*) as count FROM products WHERE category_id = $1",
      [id],
    );
    if (parseInt(check.rows[0].count) > 0) {
      throw new Error("CATEGORY_HAS_PRODUCTS");
    }

    const result = await pool.query(
      "DELETE FROM categories WHERE id = $1 RETURNING id",
      [id],
    );
    return result.rows[0] || null;
  }
}
