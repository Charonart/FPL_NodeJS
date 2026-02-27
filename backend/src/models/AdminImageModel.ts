import { pool } from '../config/database';

export interface CreateImageInput {
  product_id: string;
  variant_id?: string;
  image_url: string;
  is_primary?: boolean;
  alt_text?: string;
  display_order?: number;
}

export interface UpdateImageInput {
  image_url?: string;
  is_primary?: boolean;
  alt_text?: string;
  display_order?: number;
}

/**
 * AdminImageModel - CRUD operations for product images
 */
export class AdminImageModel {

  /**
   * Get all images of a product
   */
  static async findByProductId(productId: string) {
    const query = `
      SELECT * FROM product_images 
      WHERE product_id = $1 
      ORDER BY is_primary DESC, display_order, created_at
    `;
    const result = await pool.query(query, [productId]);
    return result.rows;
  }

  /**
   * Find image by ID
   */
  static async findById(id: string) {
    const result = await pool.query('SELECT * FROM product_images WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  /**
   * Create a new image
   */
  static async create(input: CreateImageInput) {
    // If this is primary, unset other primaries first
    if (input.is_primary) {
      await pool.query(
        'UPDATE product_images SET is_primary = false WHERE product_id = $1',
        [input.product_id]
      );
    }

    const query = `
      INSERT INTO product_images (product_id, variant_id, image_url, is_primary, alt_text, display_order)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;
    const result = await pool.query(query, [
      input.product_id,
      input.variant_id || null,
      input.image_url,
      input.is_primary ?? false,
      input.alt_text || null,
      input.display_order ?? 0
    ]);
    return result.rows[0];
  }

  /**
   * Update an image
   */
  static async update(id: string, input: UpdateImageInput) {
    // If setting as primary, unset other primaries
    if (input.is_primary) {
      const image = await this.findById(id);
      if (image) {
        await pool.query(
          'UPDATE product_images SET is_primary = false WHERE product_id = $1 AND id != $2',
          [image.product_id, id]
        );
      }
    }

    const query = `
      UPDATE product_images SET
        image_url = COALESCE($1, image_url),
        is_primary = COALESCE($2, is_primary),
        alt_text = COALESCE($3, alt_text),
        display_order = COALESCE($4, display_order)
      WHERE id = $5
      RETURNING *
    `;
    const result = await pool.query(query, [
      input.image_url,
      input.is_primary,
      input.alt_text,
      input.display_order,
      id
    ]);
    return result.rows[0] || null;
  }

  /**
   * Delete an image
   */
  static async delete(id: string) {
    const result = await pool.query(
      'DELETE FROM product_images WHERE id = $1 RETURNING id, product_id',
      [id]
    );
    return result.rows[0] || null;
  }

  /**
   * Set image as primary
   */
  static async setPrimary(id: string) {
    const image = await this.findById(id);
    if (!image) return null;

    await pool.query(
      'UPDATE product_images SET is_primary = false WHERE product_id = $1',
      [image.product_id]
    );
    
    const result = await pool.query(
      'UPDATE product_images SET is_primary = true WHERE id = $1 RETURNING *',
      [id]
    );
    return result.rows[0];
  }
}
