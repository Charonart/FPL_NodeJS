"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BrandModel = void 0;
const database_1 = require("../config/database");
/**
 * BrandModel - Handles brand-related database operations
 */
class BrandModel {
    /**
     * Find all active brands, optionally filter by featured
     */
    static async findAll(featured) {
        let query = `
      SELECT id, name, slug, logo_url as image
      FROM brands
      WHERE is_active = true
    `;
        if (featured === true) {
            query += ` AND featured = true`;
        }
        query += ` ORDER BY name ASC`;
        const result = await database_1.pool.query(query);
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
    static async findBySlug(slug) {
        const query = `
      SELECT id, name, slug, logo_url as image
      FROM brands
      WHERE slug = $1 AND is_active = true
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
            image: row.image
        };
    }
    /**
     * Find brand by ID
     */
    static async findById(id) {
        const query = `
      SELECT id, name, slug, logo_url as image
      FROM brands
      WHERE id = $1 AND is_active = true
    `;
        const result = await database_1.pool.query(query, [id]);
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
exports.BrandModel = BrandModel;
//# sourceMappingURL=BrandModel.js.map