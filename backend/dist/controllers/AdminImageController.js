"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminImageController = exports.updateImageSchema = exports.createImageSchema = void 0;
const AdminImageModel_1 = require("../models/AdminImageModel");
const helpers_1 = require("../utils/helpers");
const zod_1 = require("zod");
// Validation Schemas
exports.createImageSchema = zod_1.z.object({
    body: zod_1.z.object({
        image_url: zod_1.z.string().url('URL hình ảnh không hợp lệ'),
        variant_id: zod_1.z.string().uuid().optional(),
        is_primary: zod_1.z.boolean().optional(),
        alt_text: zod_1.z.string().optional(),
        display_order: zod_1.z.number().int().min(0).optional()
    })
});
exports.updateImageSchema = zod_1.z.object({
    body: zod_1.z.object({
        image_url: zod_1.z.string().url().optional(),
        is_primary: zod_1.z.boolean().optional(),
        alt_text: zod_1.z.string().optional(),
        display_order: zod_1.z.number().int().min(0).optional()
    })
});
/**
 * AdminImageController - Handles product image CRUD
 */
class AdminImageController {
    /**
     * GET /api/v1/admin/products/:productId/images
     */
    static async getImages(req, res) {
        try {
            const { productId } = req.params;
            const images = await AdminImageModel_1.AdminImageModel.findByProductId(productId);
            (0, helpers_1.successResponse)(res, images, 'Lấy danh sách hình ảnh thành công');
        }
        catch (error) {
            console.error('Error fetching images:', error);
            (0, helpers_1.errorResponse)(res, 'Lỗi lấy danh sách hình ảnh', 500);
        }
    }
    /**
     * POST /api/v1/admin/products/:productId/images
     */
    static async createImage(req, res) {
        try {
            const { productId } = req.params;
            const image = await AdminImageModel_1.AdminImageModel.create({
                ...req.body,
                product_id: productId
            });
            (0, helpers_1.successResponse)(res, image, 'Thêm hình ảnh thành công', 201);
        }
        catch (error) {
            console.error('Error creating image:', error);
            (0, helpers_1.errorResponse)(res, 'Lỗi thêm hình ảnh', 500);
        }
    }
    /**
     * PUT /api/v1/admin/images/:id
     */
    static async updateImage(req, res) {
        try {
            const { id } = req.params;
            const image = await AdminImageModel_1.AdminImageModel.update(id, req.body);
            if (!image) {
                (0, helpers_1.errorResponse)(res, 'Hình ảnh không tồn tại', 404);
                return;
            }
            (0, helpers_1.successResponse)(res, image, 'Cập nhật hình ảnh thành công');
        }
        catch (error) {
            console.error('Error updating image:', error);
            (0, helpers_1.errorResponse)(res, 'Lỗi cập nhật hình ảnh', 500);
        }
    }
    /**
     * DELETE /api/v1/admin/images/:id
     */
    static async deleteImage(req, res) {
        try {
            const { id } = req.params;
            const result = await AdminImageModel_1.AdminImageModel.delete(id);
            if (!result) {
                (0, helpers_1.errorResponse)(res, 'Hình ảnh không tồn tại', 404);
                return;
            }
            (0, helpers_1.successResponse)(res, { id }, 'Xóa hình ảnh thành công');
        }
        catch (error) {
            console.error('Error deleting image:', error);
            (0, helpers_1.errorResponse)(res, 'Lỗi xóa hình ảnh', 500);
        }
    }
    /**
     * PUT /api/v1/admin/images/:id/primary
     */
    static async setPrimary(req, res) {
        try {
            const { id } = req.params;
            const image = await AdminImageModel_1.AdminImageModel.setPrimary(id);
            if (!image) {
                (0, helpers_1.errorResponse)(res, 'Hình ảnh không tồn tại', 404);
                return;
            }
            (0, helpers_1.successResponse)(res, image, 'Đặt hình ảnh chính thành công');
        }
        catch (error) {
            console.error('Error setting primary image:', error);
            (0, helpers_1.errorResponse)(res, 'Lỗi đặt hình ảnh chính', 500);
        }
    }
}
exports.AdminImageController = AdminImageController;
//# sourceMappingURL=AdminImageController.js.map