"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductModel = void 0;
const database_1 = require("../config/database");
/**
 * ProductModel - Handles product-related database operations
 */
class ProductModel {
    /**
     * Find all products with filters and pagination
     */
    static async findAll(filters = {}, pagination = { page: 1, limit: 10 }) {
        const { page, limit } = pagination;
        const offset = (page - 1) * limit;
        // Build WHERE conditions
        const conditions = ['p.is_active = true'];
        const params = [];
        let paramIndex = 1;
        if (filters.q) {
            conditions.push(`(p.name ILIKE $${paramIndex} OR p.description ILIKE $${paramIndex})`);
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
        let orderBy = 'p.created_at DESC';
        switch (filters.sort) {
            case 'top_sold':
                orderBy = 'p.sold_count DESC NULLS LAST';
                break;
            case 'price_asc':
                orderBy = 'p.price ASC';
                break;
            case 'price_desc':
                orderBy = 'p.price DESC';
                break;
            case 'newest':
                orderBy = 'p.created_at DESC';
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
      WHERE ${conditions.join(' AND ')}
      ORDER BY ${orderBy}
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
    `;
        params.push(limit, offset);
        const result = await database_1.pool.query(query, params);
        return result.rows.map(row => ({
            id: row.id,
            name: row.name,
            slug: row.slug,
            brand: row.brand_name ? { name: row.brand_name, slug: row.brand_slug } : null,
            image: row.image,
            price: parseFloat(row.price),
            original_price: row.original_price ? parseFloat(row.original_price) : null,
            rating: row.rating ? parseFloat(row.rating) : null,
            sold_count: row.sold_count || null,
            has_gift: row.has_gift,
            category_slug: row.category_slug
        }));
    }
    /**
     * Count products matching filters
     */
    static async count(filters = {}) {
        const conditions = ['p.is_active = true'];
        const params = [];
        let paramIndex = 1;
        if (filters.q) {
            conditions.push(`(p.name ILIKE $${paramIndex} OR p.description ILIKE $${paramIndex})`);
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
      WHERE ${conditions.join(' AND ')}
    `;
        const result = await database_1.pool.query(query, params);
        return parseInt(result.rows[0].total);
    }
    /**
     * Find product by slug
     */
    static async findBySlug(slug) {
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
        const result = await database_1.pool.query(query, [slug]);
        if (result.rows.length === 0) {
            return null;
        }
        const row = result.rows[0];
        return {
            id: row.id,
            name: row.name,
            slug: row.slug,
            brand: row.brand_name ? { name: row.brand_name, slug: row.brand_slug } : null,
            image: row.image,
            price: parseFloat(row.price),
            original_price: row.original_price ? parseFloat(row.original_price) : null,
            rating: row.rating ? parseFloat(row.rating) : null,
            sold_count: row.sold_count || null,
            has_gift: row.has_gift,
            category_slug: row.category_slug
        };
    }
}
exports.ProductModel = ProductModel;
//# sourceMappingURL=ProductModel.js.map