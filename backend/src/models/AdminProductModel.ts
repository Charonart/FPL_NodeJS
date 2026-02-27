import { pool } from "../config/database";
import { slugify } from "../utils/helpers";

export interface CreateProductInput {
  name: string;
  price: number;
  original_price?: number;
  category_id?: string;
  brand_id?: string;
  description?: string;
  short_description?: string;
  sku?: string;
  weight_grams?: number;
  is_featured?: boolean;
  is_new?: boolean;
  is_active?: boolean;
  meta_title?: string;
  meta_description?: string;
}

export interface UpdateProductInput {
  name?: string;
  price?: number;
  original_price?: number;
  category_id?: string;
  brand_id?: string;
  description?: string;
  short_description?: string;
  sku?: string;
  weight_grams?: number;
  is_featured?: boolean;
  is_new?: boolean;
  is_active?: boolean;
  meta_title?: string;
  meta_description?: string;
}

/**
 * AdminProductModel - CRUD operations for products (Admin only)
 */
export class AdminProductModel {
  /**
   * Get all products with pagination (Admin view - includes inactive)
   */
  static async findAll(
    pagination: { page: number; limit: number },
    filters?: {
      q?: string;
      category_id?: string;
      brand_id?: string;
      is_active?: boolean;
    },
  ) {
    const offset = (pagination.page - 1) * pagination.limit;
    const conditions: string[] = [];
    const params: any[] = [];
    let paramIndex = 1;

    if (filters?.q) {
      conditions.push(
        `(p.name ILIKE $${paramIndex} OR p.sku ILIKE $${paramIndex})`,
      );
      params.push(`%${filters.q}%`);
      paramIndex++;
    }
    if (filters?.category_id) {
      conditions.push(`p.category_id = $${paramIndex}`);
      params.push(filters.category_id);
      paramIndex++;
    }
    if (filters?.brand_id) {
      conditions.push(`p.brand_id = $${paramIndex}`);
      params.push(filters.brand_id);
      paramIndex++;
    }
    if (filters?.is_active !== undefined) {
      conditions.push(`p.is_active = $${paramIndex}`);
      params.push(filters.is_active);
      paramIndex++;
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const query = `
      SELECT p.*, c.name as category_name, b.name as brand_name,
        (SELECT COUNT(*) FROM product_variants pv WHERE pv.product_id = p.id) as variant_count,
        (SELECT COUNT(*) FROM product_images pi WHERE pi.product_id = p.id) as image_count,
        (
          SELECT pi.image_url FROM product_images pi 
          WHERE pi.product_id = p.id AND pi.is_primary = true 
          LIMIT 1
        ) as primary_image_url
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN brands b ON p.brand_id = b.id
      ${whereClause}
      ORDER BY p.created_at DESC
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
    `;

    params.push(pagination.limit, offset);
    const result = await pool.query(query, params);
    return result.rows;
  }

  /**
   * Count all products with filters
   */
  static async count(filters?: {
    q?: string;
    category_id?: string;
    brand_id?: string;
    is_active?: boolean;
  }) {
    const conditions: string[] = [];
    const params: any[] = [];
    let paramIndex = 1;

    if (filters?.q) {
      conditions.push(
        `(name ILIKE $${paramIndex} OR sku ILIKE $${paramIndex})`,
      );
      params.push(`%${filters.q}%`);
      paramIndex++;
    }
    if (filters?.category_id) {
      conditions.push(`category_id = $${paramIndex}`);
      params.push(filters.category_id);
      paramIndex++;
    }
    if (filters?.brand_id) {
      conditions.push(`brand_id = $${paramIndex}`);
      params.push(filters.brand_id);
      paramIndex++;
    }
    if (filters?.is_active !== undefined) {
      conditions.push(`is_active = $${paramIndex}`);
      params.push(filters.is_active);
      paramIndex++;
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const result = await pool.query(
      `SELECT COUNT(*) as count FROM products ${whereClause}`,
      params,
    );
    return parseInt(result.rows[0].count);
  }

  /**
   * Find product by ID with variants, images, gifts
   */
  static async findById(id: string) {
    const productQuery = `
      SELECT p.*, c.name as category_name, b.name as brand_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN brands b ON p.brand_id = b.id
      WHERE p.id = $1
    `;
    const productResult = await pool.query(productQuery, [id]);
    if (productResult.rows.length === 0) return null;

    const product = productResult.rows[0];

    // Get variants
    const variantsResult = await pool.query(
      "SELECT * FROM product_variants WHERE product_id = $1 ORDER BY created_at",
      [id],
    );
    product.variants = variantsResult.rows;

    // Get images
    const imagesResult = await pool.query(
      "SELECT * FROM product_images WHERE product_id = $1 ORDER BY display_order, created_at",
      [id],
    );
    product.images = imagesResult.rows;

    // Get gifts
    const giftsResult = await pool.query(
      `
      SELECT g.*, pg.is_active as link_active
      FROM product_gifts pg
      JOIN gifts g ON pg.gift_id = g.id
      WHERE pg.product_id = $1
    `,
      [id],
    );
    product.gifts = giftsResult.rows;

    return product;
  }

  /**
   * Create a new product
   */
  static async create(input: CreateProductInput) {
    const slug = slugify(input.name);

    const query = `
      INSERT INTO products (
        name, slug, price, original_price, category_id, brand_id, 
        description, short_description, sku, weight_grams,
        is_featured, is_new, is_active, meta_title, meta_description, published_at
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, NOW())
      RETURNING *
    `;

    const result = await pool.query(query, [
      input.name,
      slug,
      input.price,
      input.original_price || null,
      input.category_id || null,
      input.brand_id || null,
      input.description || null,
      input.short_description || null,
      input.sku || null,
      input.weight_grams || null,
      input.is_featured ?? false,
      input.is_new ?? false,
      input.is_active ?? true,
      input.meta_title || null,
      input.meta_description || null,
    ]);

    return result.rows[0];
  }

  /**
   * Update a product
   */
  static async update(id: string, input: UpdateProductInput) {
    let slug;
    if (input.name) {
      slug = slugify(input.name);
    }

    const query = `
      UPDATE products SET
        name = COALESCE($1, name),
        slug = COALESCE($2, slug),
        price = COALESCE($3, price),
        original_price = COALESCE($4, original_price),
        category_id = COALESCE($5, category_id),
        brand_id = COALESCE($6, brand_id),
        description = COALESCE($7, description),
        short_description = COALESCE($8, short_description),
        sku = COALESCE($9, sku),
        weight_grams = COALESCE($10, weight_grams),
        is_featured = COALESCE($11, is_featured),
        is_new = COALESCE($12, is_new),
        is_active = COALESCE($13, is_active),
        meta_title = COALESCE($14, meta_title),
        meta_description = COALESCE($15, meta_description),
        updated_at = NOW()
      WHERE id = $16
      RETURNING *
    `;

    const result = await pool.query(query, [
      input.name,
      slug,
      input.price,
      input.original_price,
      input.category_id,
      input.brand_id,
      input.description,
      input.short_description,
      input.sku,
      input.weight_grams,
      input.is_featured,
      input.is_new,
      input.is_active,
      input.meta_title,
      input.meta_description,
      id,
    ]);

    return result.rows[0] || null;
  }

  /**
   * Soft delete a product
   */
  static async delete(id: string) {
    const query = `
      UPDATE products SET is_active = false, updated_at = NOW()
      WHERE id = $1
      RETURNING id
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }
}
