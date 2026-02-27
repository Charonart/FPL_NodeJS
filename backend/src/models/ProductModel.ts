import { pool } from "../config/database";

/**
 * Product interface matching API response format
 */
interface Product {
  id: string;
  name: string;
  slug: string;
  brand: { name: string; slug: string } | null;
  image: string | null;
  price: number;
  original_price: number | null;
  rating: number | null;
  sold_count: number | null;
  has_gift: boolean;
  category_slug: string | null;
  images?: any[];
  variants?: any[];
  gifts?: any[];
}

/**
 * Product filters interface
 */
interface ProductFilters {
  q?: string; // Search query
  category?: string; // Category slug
  brand?: string; // Brand slug
  sort?: string; // Sort option: top_sold, price_asc, price_desc, newest
  is_featured?: boolean;
  is_new?: boolean;
}

/**
 * Pagination interface
 */
interface Pagination {
  page: number;
  limit: number;
}

/**
 * ProductModel - Handles product-related database operations
 */
export class ProductModel {
  /**
   * Find all products with filters and pagination
   */
  static async findAll(
    filters: ProductFilters = {},
    pagination: Pagination = { page: 1, limit: 10 },
  ): Promise<Product[]> {
    const { page, limit } = pagination;
    const offset = (page - 1) * limit;

    // Build WHERE conditions
    const conditions: string[] = ["p.is_active = true"];
    const params: any[] = [];
    let paramIndex = 1;

    if (filters.q) {
      conditions.push(
        `(p.name ILIKE $${paramIndex} OR p.description ILIKE $${paramIndex})`,
      );
      params.push(`%${filters.q}%`);
      paramIndex++;
    }

    if (filters.category) {
      conditions.push(`c.slug = $${paramIndex}`);
      params.push(filters.category);
      paramIndex++;
    }

    if (filters.brand) {
      conditions.push(`b.slug = $${paramIndex}`);
      params.push(filters.brand);
      paramIndex++;
    }

    if (filters.is_featured) {
      conditions.push(`p.is_featured = true`);
    }

    if (filters.is_new) {
      conditions.push(`p.is_new = true`);
    }

    // Build ORDER BY
    let orderBy = "p.created_at DESC";
    switch (filters.sort) {
      case "top_sold":
        orderBy = "p.sold_count DESC NULLS LAST";
        break;
      case "price_asc":
        orderBy = "p.price ASC";
        break;
      case "price_desc":
        orderBy = "p.price DESC";
        break;
      case "newest":
        orderBy = "p.created_at DESC";
        break;
    }

    const query = `
      SELECT 
        p.id,
        p.name,
        p.slug,
        p.price,
        p.original_price,
        p.sold_count,
        p.is_featured,
        b.name as brand_name,
        b.slug as brand_slug,
        c.slug as category_slug,
        (
          SELECT image_url FROM product_images pi 
          WHERE pi.product_id = p.id AND pi.is_primary = true 
          LIMIT 1
        ) as image,
        (
          SELECT ROUND(AVG(rating)::numeric, 1) FROM product_reviews pr 
          WHERE pr.product_id = p.id AND pr.is_approved = true
        ) as rating,
        EXISTS (
          SELECT 1 
          FROM product_gifts pg 
          JOIN gifts g ON pg.gift_id = g.id 
          WHERE pg.product_id = p.id 
            AND pg.is_active = true 
            AND g.is_active = true 
            AND (g.start_date IS NULL OR g.start_date <= NOW()) 
            AND (g.end_date IS NULL OR g.end_date >= NOW())
            AND (g.total_quantity IS NULL OR g.remaining_quantity > 0)
        ) as has_gift
      FROM products p
      LEFT JOIN brands b ON p.brand_id = b.id
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE ${conditions.join(" AND ")}
      ORDER BY ${orderBy}
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
    `;

    params.push(limit, offset);

    const result = await pool.query(query, params);

    return result.rows.map((row) => ({
      id: row.id,
      name: row.name,
      slug: row.slug,
      brand: row.brand_name
        ? { name: row.brand_name, slug: row.brand_slug }
        : null,
      image: row.image,
      price: parseFloat(row.price),
      original_price: row.original_price
        ? parseFloat(row.original_price)
        : null,
      rating: row.rating ? parseFloat(row.rating) : null,
      sold_count: row.sold_count || null,
      has_gift: row.has_gift,
      category_slug: row.category_slug,
    }));
  }

  /**
   * Count products matching filters
   */
  static async count(filters: ProductFilters = {}): Promise<number> {
    const conditions: string[] = ["p.is_active = true"];
    const params: any[] = [];
    let paramIndex = 1;

    if (filters.q) {
      conditions.push(
        `(p.name ILIKE $${paramIndex} OR p.description ILIKE $${paramIndex})`,
      );
      params.push(`%${filters.q}%`);
      paramIndex++;
    }

    if (filters.category) {
      conditions.push(`c.slug = $${paramIndex}`);
      params.push(filters.category);
      paramIndex++;
    }

    if (filters.brand) {
      conditions.push(`b.slug = $${paramIndex}`);
      params.push(filters.brand);
      paramIndex++;
    }

    if (filters.is_featured) {
      conditions.push(`p.is_featured = true`);
    }

    if (filters.is_new) {
      conditions.push(`p.is_new = true`);
    }

    const query = `
      SELECT COUNT(*) as total
      FROM products p
      LEFT JOIN brands b ON p.brand_id = b.id
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE ${conditions.join(" AND ")}
    `;

    const result = await pool.query(query, params);
    return parseInt(result.rows[0].total);
  }

  /**
   * Find product by ID
   */
  static async findById(id: string): Promise<Product | null> {
    const query = `
      SELECT 
        p.id,
        p.name,
        p.slug,
        p.price,
        p.original_price,
        p.sold_count,
        b.name as brand_name,
        b.slug as brand_slug,
        c.slug as category_slug,
        (
          SELECT image_url FROM product_images pi 
          WHERE pi.product_id = p.id AND pi.is_primary = true 
          LIMIT 1
        ) as image,
        (
          SELECT ROUND(AVG(rating)::numeric, 1) FROM product_reviews pr 
          WHERE pr.product_id = p.id AND pr.is_approved = true
        ) as rating,
        EXISTS (
          SELECT 1 
          FROM product_gifts pg 
          JOIN gifts g ON pg.gift_id = g.id 
          WHERE pg.product_id = p.id 
            AND pg.is_active = true 
            AND g.is_active = true 
            AND (g.start_date IS NULL OR g.start_date <= NOW()) 
            AND (g.end_date IS NULL OR g.end_date >= NOW())
            AND (g.total_quantity IS NULL OR g.remaining_quantity > 0)
        ) as has_gift
      FROM products p
      LEFT JOIN brands b ON p.brand_id = b.id
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.id = $1 AND p.is_active = true
    `;

    try {
      const result = await pool.query(query, [id]);

      if (result.rows.length === 0) {
        return null;
      }

      const row = result.rows[0];
      const product: Product = {
        id: row.id,
        name: row.name,
        slug: row.slug,
        brand: row.brand_name
          ? { name: row.brand_name, slug: row.brand_slug }
          : null,
        image: row.image,
        price: parseFloat(row.price),
        original_price: row.original_price
          ? parseFloat(row.original_price)
          : null,
        rating: row.rating ? parseFloat(row.rating) : null,
        sold_count: row.sold_count || null,
        has_gift: row.has_gift,
        category_slug: row.category_slug,
      };

      // Fetch images
      const imagesResult = await pool.query(
        "SELECT * FROM product_images WHERE product_id = $1 ORDER BY display_order ASC",
        [id],
      );
      product.images = imagesResult.rows;

      // Fetch variants
      const variantsResult = await pool.query(
        "SELECT * FROM product_variants WHERE product_id = $1 AND is_active = true ORDER BY created_at ASC",
        [id],
      );
      product.variants = variantsResult.rows;

      // Fetch gifts
      const giftsResult = await pool.query(
        `SELECT g.* 
         FROM product_gifts pg 
         JOIN gifts g ON pg.gift_id = g.id 
         WHERE pg.product_id = $1 
           AND pg.is_active = true 
           AND g.is_active = true 
           AND (g.start_date IS NULL OR g.start_date <= NOW()) 
           AND (g.end_date IS NULL OR g.end_date >= NOW())
           AND (g.total_quantity IS NULL OR g.remaining_quantity > 0)`,
        [id],
      );
      product.gifts = giftsResult.rows;

      return product;
    } catch (error) {
      // Handle invalid UUID syntax error smoothly
      return null;
    }
  }

  /**
   * Find product by slug
   */
  static async findBySlug(slug: string): Promise<Product | null> {
    const query = `
      SELECT 
        p.id,
        p.name,
        p.slug,
        p.price,
        p.original_price,
        p.sold_count,
        b.name as brand_name,
        b.slug as brand_slug,
        c.slug as category_slug,
        (
          SELECT image_url FROM product_images pi 
          WHERE pi.product_id = p.id AND pi.is_primary = true 
          LIMIT 1
        ) as image,
        (
          SELECT ROUND(AVG(rating)::numeric, 1) FROM product_reviews pr 
          WHERE pr.product_id = p.id AND pr.is_approved = true
        ) as rating,
        EXISTS (
          SELECT 1 
          FROM product_gifts pg 
          JOIN gifts g ON pg.gift_id = g.id 
          WHERE pg.product_id = p.id 
            AND pg.is_active = true 
            AND g.is_active = true 
            AND (g.start_date IS NULL OR g.start_date <= NOW()) 
            AND (g.end_date IS NULL OR g.end_date >= NOW())
            AND (g.total_quantity IS NULL OR g.remaining_quantity > 0)
        ) as has_gift
      FROM products p
      LEFT JOIN brands b ON p.brand_id = b.id
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.slug = $1 AND p.is_active = true
    `;

    const result = await pool.query(query, [slug]);

    if (result.rows.length === 0) {
      return null;
    }

    const row = result.rows[0];
    const product: Product = {
      id: row.id,
      name: row.name,
      slug: row.slug,
      brand: row.brand_name
        ? { name: row.brand_name, slug: row.brand_slug }
        : null,
      image: row.image,
      price: parseFloat(row.price),
      original_price: row.original_price
        ? parseFloat(row.original_price)
        : null,
      rating: row.rating ? parseFloat(row.rating) : null,
      sold_count: row.sold_count || null,
      has_gift: row.has_gift,
      category_slug: row.category_slug,
    };

    // Fetch images
    const imagesResult = await pool.query(
      "SELECT * FROM product_images WHERE product_id = $1 ORDER BY display_order ASC",
      [row.id],
    );
    product.images = imagesResult.rows;

    // Fetch variants
    const variantsResult = await pool.query(
      "SELECT * FROM product_variants WHERE product_id = $1 AND is_active = true ORDER BY created_at ASC",
      [row.id],
    );
    product.variants = variantsResult.rows;

    // Fetch gifts
    const giftsResult = await pool.query(
      `SELECT g.* 
       FROM product_gifts pg 
       JOIN gifts g ON pg.gift_id = g.id 
       WHERE pg.product_id = $1 
         AND pg.is_active = true 
         AND g.is_active = true 
         AND (g.start_date IS NULL OR g.start_date <= NOW()) 
         AND (g.end_date IS NULL OR g.end_date >= NOW())
         AND (g.total_quantity IS NULL OR g.remaining_quantity > 0)`,
      [row.id],
    );
    product.gifts = giftsResult.rows;

    return product;
  }
}
