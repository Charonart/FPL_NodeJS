"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminGiftModel = void 0;
const database_1 = require("../config/database");
/**
 * AdminGiftModel - Manage product-gift associations
 */
class AdminGiftModel {
    /**
     * Get all gifts linked to a product
     */
    static async findByProductId(productId) {
        const query = `
      SELECT g.*, pg.is_active as link_active, pg.id as link_id
      FROM product_gifts pg
      JOIN gifts g ON pg.gift_id = g.id
      WHERE pg.product_id = $1
      ORDER BY g.created_at DESC
    `;
        const result = await database_1.pool.query(query, [productId]);
        return result.rows;
    }
    /**
     * Get all available gifts (for selection)
     */
    static async findAllGifts() {
        const query = `
      SELECT * FROM gifts 
      WHERE is_active = true 
        AND (end_date IS NULL OR end_date > NOW())
        AND (remaining_quantity IS NULL OR remaining_quantity > 0)
      ORDER BY created_at DESC
    `;
        const result = await database_1.pool.query(query);
        return result.rows;
    }
    /**
     * Link a gift to a product
     */
    static async addGift(productId, giftId) {
        // Check if already exists
        const existing = await database_1.pool.query('SELECT id FROM product_gifts WHERE product_id = $1 AND gift_id = $2', [productId, giftId]);
        if (existing.rows.length > 0) {
            // Reactivate if exists
            const result = await database_1.pool.query('UPDATE product_gifts SET is_active = true WHERE product_id = $1 AND gift_id = $2 RETURNING *', [productId, giftId]);
            return result.rows[0];
        }
        const query = `
      INSERT INTO product_gifts (product_id, gift_id, is_active)
      VALUES ($1, $2, true)
      RETURNING *
    `;
        const result = await database_1.pool.query(query, [productId, giftId]);
        return result.rows[0];
    }
    /**
     * Remove a gift from a product
     */
    static async removeGift(productId, giftId) {
        const result = await database_1.pool.query('DELETE FROM product_gifts WHERE product_id = $1 AND gift_id = $2 RETURNING id', [productId, giftId]);
        return result.rows[0] || null;
    }
    /**
     * Toggle gift link active status
     */
    static async toggleGiftActive(productId, giftId) {
        const result = await database_1.pool.query(`
      UPDATE product_gifts 
      SET is_active = NOT is_active 
      WHERE product_id = $1 AND gift_id = $2
      RETURNING *
    `, [productId, giftId]);
        return result.rows[0] || null;
    }
}
exports.AdminGiftModel = AdminGiftModel;
//# sourceMappingURL=AdminGiftModel.js.map