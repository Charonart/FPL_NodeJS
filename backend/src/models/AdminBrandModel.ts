import { pool } from "../config/database";
import { slugify } from "../utils/helpers";

/**
 * AdminBrandModel - Database operations for Admin Brand Management
 */
export class AdminBrandModel {
  /**
   * Get all brands with pagination, search, and product count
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
        `(b.name ILIKE $${paramIndex} OR b.slug ILIKE $${paramIndex})`,
      );
      params.push(`%${filters.q}%`);
      paramIndex++;
    }

    if (filters.is_active !== undefined) {
      conditions.push(`b.is_active = $${paramIndex++}`);
      params.push(filters.is_active);
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const query = `
      SELECT b.*,
             COUNT(p.id)::int as product_count
      FROM brands b
      LEFT JOIN products p ON p.brand_id = b.id AND p.is_active = true
      ${whereClause}
      GROUP BY b.id
      ORDER BY b.name ASC
      LIMIT $${paramIndex++} OFFSET $${paramIndex}
    `;
    params.push(pagination.limit, offset);

    const result = await pool.query(query, params);
    return result.rows;
  }

  /**
   * Count brands with filters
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
      `SELECT COUNT(*) as count FROM brands ${whereClause}`,
      params,
    );
    return parseInt(result.rows[0].count);
  }

  /**
   * Get single brand by ID
   */
  static async findById(id: string) {
    const query = `
      SELECT b.*,
             COUNT(p.id)::int as product_count
      FROM brands b
      LEFT JOIN products p ON p.brand_id = b.id
      WHERE b.id = $1
      GROUP BY b.id
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  /**
   * Create a new brand
   */
  static async create(data: {
    name: string;
    slug?: string;
    logo_url?: string;
    featured?: boolean;
    is_active?: boolean;
  }) {
    const slug = data.slug || slugify(data.name);
    const query = `
      INSERT INTO brands (name, slug, logo_url, featured, is_active)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;
    const result = await pool.query(query, [
      data.name,
      slug,
      data.logo_url || null,
      data.featured ?? false,
      data.is_active ?? true,
    ]);
    return result.rows[0];
  }

  /**
   * Update a brand
   */
  static async update(id: string, data: Record<string, any>) {
    const allowedFields = ["name", "slug", "logo_url", "featured", "is_active"];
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
      UPDATE brands SET ${updates.join(", ")}
      WHERE id = $1
      RETURNING *
    `;
    const result = await pool.query(query, params);
    return result.rows[0] || null;
  }

  /**
   * Delete a brand (only if no products reference it)
   */
  static async delete(id: string) {
    const check = await pool.query(
      "SELECT COUNT(*) as count FROM products WHERE brand_id = $1",
      [id],
    );
    if (parseInt(check.rows[0].count) > 0) {
      throw new Error("BRAND_HAS_PRODUCTS");
    }

    const result = await pool.query(
      "DELETE FROM brands WHERE id = $1 RETURNING id",
      [id],
    );
    return result.rows[0] || null;
  }
}
