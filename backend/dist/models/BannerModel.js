"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BannerModel = void 0;
const database_1 = require("../config/database");
/**
 * BannerModel - Handles banner/CMS-related database operations
 */
class BannerModel {
    /**
     * Find banners by position (e.g., 'home_top', 'home_middle')
     */
    static async findByPosition(position) {
        const now = new Date().toISOString();
        const query = `
      SELECT id, title, image_url, action_type, action_target, position
      FROM banners
      WHERE position = $1 
        AND is_active = true
        AND (start_at IS NULL OR start_at <= $2)
        AND (end_at IS NULL OR end_at >= $2)
      ORDER BY display_order ASC
    `;
        const result = await database_1.pool.query(query, [position, now]);
        return result.rows.map(row => ({
            id: row.id,
            title: row.title,
            image_url: row.image_url,
            redirect_type: row.action_type,
            redirect_target: row.action_target,
            position: row.position
        }));
    }
    /**
     * Find all active banners
     */
    static async findAll() {
        const now = new Date().toISOString();
        const query = `
      SELECT id, title, image_url, action_type, action_target, position
      FROM banners
      WHERE is_active = true
        AND (start_at IS NULL OR start_at <= $1)
        AND (end_at IS NULL OR end_at >= $1)
      ORDER BY position ASC, display_order ASC
    `;
        const result = await database_1.pool.query(query, [now]);
        return result.rows.map(row => ({
            id: row.id,
            title: row.title,
            image_url: row.image_url,
            redirect_type: row.action_type,
            redirect_target: row.action_target,
            position: row.position
        }));
    }
    /**
     * Find banner by ID
     */
    static async findById(id) {
        const query = `
      SELECT id, title, image_url, action_type, action_target, position
      FROM banners
      WHERE id = $1 AND is_active = true
    `;
        const result = await database_1.pool.query(query, [id]);
        if (result.rows.length === 0) {
            return null;
        }
        const row = result.rows[0];
        return {
            id: row.id,
            title: row.title,
            image_url: row.image_url,
            redirect_type: row.action_type,
            redirect_target: row.action_target,
            position: row.position
        };
    }
}
exports.BannerModel = BannerModel;
//# sourceMappingURL=BannerModel.js.map