"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminGiftController = exports.addGiftSchema = void 0;
const AdminGiftModel_1 = require("../models/AdminGiftModel");
const helpers_1 = require("../utils/helpers");
const zod_1 = require("zod");
// Validation Schemas
exports.addGiftSchema = zod_1.z.object({
    body: zod_1.z.object({
        gift_id: zod_1.z.string().uuid('Gift ID không hợp lệ')
    })
});
/**
 * AdminGiftController - Handles product-gift associations
 */
class AdminGiftController {
    /**
     * GET /api/v1/admin/products/:productId/gifts
     */
    static async getGifts(req, res) {
        try {
            const { productId } = req.params;
            const gifts = await AdminGiftModel_1.AdminGiftModel.findByProductId(productId);
            (0, helpers_1.successResponse)(res, gifts, 'Lấy danh sách quà tặng thành công');
        }
        catch (error) {
            console.error('Error fetching gifts:', error);
            (0, helpers_1.errorResponse)(res, 'Lỗi lấy danh sách quà tặng', 500);
        }
    }
    /**
     * GET /api/v1/admin/gifts
     * Get all available gifts for selection
     */
    static async getAllGifts(req, res) {
        try {
            const gifts = await AdminGiftModel_1.AdminGiftModel.findAllGifts();
            (0, helpers_1.successResponse)(res, gifts, 'Lấy danh sách quà tặng thành công');
        }
        catch (error) {
            console.error('Error fetching all gifts:', error);
            (0, helpers_1.errorResponse)(res, 'Lỗi lấy danh sách quà tặng', 500);
        }
    }
    /**
     * POST /api/v1/admin/products/:productId/gifts
     */
    static async addGift(req, res) {
        try {
            const { productId } = req.params;
            const { gift_id } = req.body;
            const link = await AdminGiftModel_1.AdminGiftModel.addGift(productId, gift_id);
            (0, helpers_1.successResponse)(res, link, 'Thêm quà tặng thành công', 201);
        }
        catch (error) {
            console.error('Error adding gift:', error);
            if (error.code === '23503') {
                (0, helpers_1.errorResponse)(res, 'Sản phẩm hoặc quà tặng không tồn tại', 404);
                return;
            }
            (0, helpers_1.errorResponse)(res, 'Lỗi thêm quà tặng', 500);
        }
    }
    /**
     * DELETE /api/v1/admin/products/:productId/gifts/:giftId
     */
    static async removeGift(req, res) {
        try {
            const { productId, giftId } = req.params;
            const result = await AdminGiftModel_1.AdminGiftModel.removeGift(productId, giftId);
            if (!result) {
                (0, helpers_1.errorResponse)(res, 'Liên kết quà tặng không tồn tại', 404);
                return;
            }
            (0, helpers_1.successResponse)(res, { productId, giftId }, 'Xóa quà tặng thành công');
        }
        catch (error) {
            console.error('Error removing gift:', error);
            (0, helpers_1.errorResponse)(res, 'Lỗi xóa quà tặng', 500);
        }
    }
}
exports.AdminGiftController = AdminGiftController;
//# sourceMappingURL=AdminGiftController.js.map