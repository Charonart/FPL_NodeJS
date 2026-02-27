import { pool } from '../config/database';

/**
 * Brand interface matching API response format
 */
interface Brand {
  id: string;
  name: string;
  slug: string;
  image: string | null;
}

/**
 * BrandModel - Handles brand-related database operations
 */
export class BrandModel {
  /**
   * Find all active brands, optionally filter by featured
   */
  static async findAll(featured?: boolean): Promise<Brand[]> {
    let query = `
      SELECT id, name, slug, logo_url as image
      FROM brands
      WHERE is_active = true
    `;

    if (featured === true) {
      query += ` AND featured = true`;
    }

    query += ` ORDER BY name ASC`;

    const result = await pool.query(query);

    return result.rows.map(row => ({
      id: row.id,
      name: row.name,
      slug: row.slug,
      image: row.image
    }));
  }

  /**
   * Find brand by slug
   */
  static async findBySlug(slug: string): Promise<Brand | null> {
    const query = `
      SELECT id, name, slug, logo_url as image
      FROM brands
      WHERE slug = $1 AND is_active = true
    `;

    const result = await pool.query(query, [slug]);

    if (result.rows.length === 0) {
      return null;
    }

    const row = result.rows[0];
    return {
      id: row.id,
      name: row.name,
      slug: row.slug,
      image: row.image
    };
  }

  /**
   * Find brand by ID
   */
  static async findById(id: string): Promise<Brand | null> {
    const query = `
      SELECT id, name, slug, logo_url as image
      FROM brands
      WHERE id = $1 AND is_active = true
    `;

    const result = await pool.query(query, [id]);

    if (result.rows.length === 0) {
      return null;
    }

    const row = result.rows[0];
    return {
      id: row.id,
      name: row.name,
      slug: row.slug,
      image: row.image
    };
  }
}
