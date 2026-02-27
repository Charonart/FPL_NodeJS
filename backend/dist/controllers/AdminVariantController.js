"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminVariantController = exports.updateVariantSchema = exports.createVariantSchema = void 0;
const AdminVariantModel_1 = require("../models/AdminVariantModel");
const helpers_1 = require("../utils/helpers");
const zod_1 = require("zod");
// Validation Schemas
exports.createVariantSchema = zod_1.z.object({
    body: zod_1.z.object({
        sku: zod_1.z.string().optional(),
        color: zod_1.z.string().optional(),
        size: zod_1.z.string().optional(),
        capacity: zod_1.z.string().optional(),
        price_override: zod_1.z.number().min(0).optional(),
        stock_quantity: zod_1.z.number().int().min(0),
        is_active: zod_1.z.boolean().optional()
    })
});
exports.updateVariantSchema = zod_1.z.object({
    body: zod_1.z.object({
        sku: zod_1.z.string().optional(),
        color: zod_1.z.string().optional(),
        size: zod_1.z.string().optional(),
        capacity: zod_1.z.string().optional(),
        price_override: zod_1.z.number().min(0).optional(),
        stock_quantity: zod_1.z.number().int().min(0).optional(),
        is_active: zod_1.z.boolean().optional()
    })
});
/**
 * AdminVariantController - Handles product variant CRUD
 */
class AdminVariantController {
    /**
     * GET /api/v1/admin/products/:productId/variants
     */
    static async getVariants(req, res) {
        try {
            const { productId } = req.params;
            const variants = await AdminVariantModel_1.AdminVariantModel.findByProductId(productId);
            (0, helpers_1.successResponse)(res, variants, 'Lấy danh sách biến thể thành công');
        }
        catch (error) {
            console.error('Error fetching variants:', error);
            (0, helpers_1.errorResponse)(res, 'Lỗi lấy danh sách biến thể', 500);
        }
    }
    /**
     * POST /api/v1/admin/products/:productId/variants
     */
    static async createVariant(req, res) {
        try {
            const { productId } = req.params;
            const variant = await AdminVariantModel_1.AdminVariantModel.create({
                ...req.body,
                product_id: productId
            });
            (0, helpers_1.successResponse)(res, variant, 'Tạo biến thể thành công', 201);
        }
        catch (error) {
            console.error('Error creating variant:', error);
            if (error.code === '23505') {
                (0, helpers_1.errorResponse)(res, 'SKU đã tồn tại', 400);
                return;
            }
            (0, helpers_1.errorResponse)(res, 'Lỗi tạo biến thể', 500);
        }
    }
    /**
     * PUT /api/v1/admin/variants/:id
     */
    static async updateVariant(req, res) {
        try {
            const { id } = req.params;
            const variant = await AdminVariantModel_1.AdminVariantModel.update(id, req.body);
            if (!variant) {
                (0, helpers_1.errorResponse)(res, 'Biến thể không tồn tại', 404);
                return;
            }
            (0, helpers_1.successResponse)(res, variant, 'Cập nhật biến thể thành công');
        }
        catch (error) {
            console.error('Error updating variant:', error);
            if (error.code === '23505') {
                (0, helpers_1.errorResponse)(res, 'SKU đã tồn tại', 400);
                return;
            }
            (0, helpers_1.errorResponse)(res, 'Lỗi cập nhật biến thể', 500);
        }
    }
    /**
     * DELETE /api/v1/admin/variants/:id
     */
    static async deleteVariant(req, res) {
        try {
            const { id } = req.params;
            const result = await AdminVariantModel_1.AdminVariantModel.delete(id);
            if (!result) {
                (0, helpers_1.errorResponse)(res, 'Biến thể không tồn tại', 404);
                return;
            }
            (0, helpers_1.successResponse)(res, { id }, 'Xóa biến thể thành công');
        }
        catch (error) {
            console.error('Error deleting variant:', error);
            (0, helpers_1.errorResponse)(res, 'Lỗi xóa biến thể', 500);
        }
    }
}
exports.AdminVariantController = AdminVariantController;
//# sourceMappingURL=AdminVariantController.js.map