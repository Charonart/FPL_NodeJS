"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryModel = void 0;
const database_1 = require("../config/database");
/**
 * CategoryModel - Handles category-related database operations
 */
class CategoryModel {
    /**
     * Find all active categories sorted by priority
     */
    static async findAll(showOnHomeOnly = false) {
        let query = `
      SELECT id, name, slug, icon_name, show_on_home, priority
      FROM categories
      WHERE is_active = true
    `;
        if (showOnHomeOnly) {
            query += ` AND show_on_home = true`;
        }
        query += ` ORDER BY priority ASC, name ASC`;
        const result = await database_1.pool.query(query);
        return result.rows.map(row => ({
            id: row.id,
            name: row.name,
            slug: row.slug,
            icon_name: row.icon_name,
            parent_id: null, // Schema doesn't have parent_id yet
            show_on_home: row.show_on_home,
            priority: row.priority
        }));
    }
    /**
     * Find category by slug
     */
    static async findBySlug(slug) {
        const query = `
      SELECT id, name, slug, icon_name, show_on_home, priority
      FROM categories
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
            icon_name: row.icon_name,
            parent_id: null,
            show_on_home: row.show_on_home,
            priority: row.priority
        };
    }
    /**
     * Find category by ID
     */
    static async findById(id) {
        const query = `
      SELECT id, name, slug, icon_name, show_on_home, priority
      FROM categories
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
            icon_name: row.icon_name,
            parent_id: null,
            show_on_home: row.show_on_home,
            priority: row.priority
        };
    }
}
exports.CategoryModel = CategoryModel;
//# sourceMappingURL=CategoryModel.js.map