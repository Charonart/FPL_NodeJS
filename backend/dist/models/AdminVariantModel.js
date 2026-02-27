"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminVariantModel = void 0;
const database_1 = require("../config/database");
/**
 * AdminVariantModel - CRUD operations for product variants
 */
class AdminVariantModel {
    /**
     * Get all variants of a product
     */
    static async findByProductId(productId) {
        const query = `
      SELECT pv.*, 
        (SELECT image_url FROM product_images pi WHERE pi.variant_id = pv.id LIMIT 1) as image_url
      FROM product_variants pv
      WHERE pv.product_id = $1
      ORDER BY pv.created_at
    `;
        const result = await database_1.pool.query(query, [productId]);
        return result.rows;
    }
    /**
     * Find variant by ID
     */
    static async findById(id) {
        const result = await database_1.pool.query('SELECT * FROM product_variants WHERE id = $1', [id]);
        return result.rows[0] || null;
    }
    /**
     * Create a new variant
     */
    static async create(input) {
        const query = `
      INSERT INTO product_variants (
        product_id, sku, color, size, capacity, price_override, stock_quantity, is_active
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *
    `;
        const result = await database_1.pool.query(query, [
            input.product_id,
            input.sku || null,
            input.color || null,
            input.size || null,
            input.capacity || null,
            input.price_override || null,
            input.stock_quantity,
            input.is_active ?? true
        ]);
        return result.rows[0];
    }
    /**
     * Update a variant
     */
    static async update(id, input) {
        const query = `
      UPDATE product_variants SET
        sku = COALESCE($1, sku),
        color = COALESCE($2, color),
        size = COALESCE($3, size),
        capacity = COALESCE($4, capacity),
        price_override = COALESCE($5, price_override),
        stock_quantity = COALESCE($6, stock_quantity),
        is_active = COALESCE($7, is_active),
        updated_at = NOW()
      WHERE id = $8
      RETURNING *
    `;
        const result = await database_1.pool.query(query, [
            input.sku,
            input.color,
            input.size,
            input.capacity,
            input.price_override,
            input.stock_quantity,
            input.is_active,
            id
        ]);
        return result.rows[0] || null;
    }
    /**
     * Delete a variant
     */
    static async delete(id) {
        const result = await database_1.pool.query('DELETE FROM product_variants WHERE id = $1 RETURNING id', [id]);
        return result.rows[0] || null;
    }
    /**
     * Update stock quantity
     */
    static async updateStock(id, quantity) {
        const result = await database_1.pool.query('UPDATE product_variants SET stock_quantity = $1, updated_at = NOW() WHERE id = $2 RETURNING *', [quantity, id]);
        return result.rows[0] || null;
    }
}
exports.AdminVariantModel = AdminVariantModel;
//# sourceMappingURL=AdminVariantModel.js.map