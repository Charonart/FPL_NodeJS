"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminProductController = exports.updateProductSchema = exports.createProductSchema = void 0;
const AdminProductModel_1 = require("../models/AdminProductModel");
const helpers_1 = require("../utils/helpers");
const zod_1 = require("zod");
// Validation Schemas
exports.createProductSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(3, 'Tên sản phẩm phải có ít nhất 3 ký tự'),
        price: zod_1.z.number().min(0, 'Giá phải lớn hơn hoặc bằng 0'),
        original_price: zod_1.z.number().min(0).optional(),
        category_id: zod_1.z.string().uuid().optional(),
        brand_id: zod_1.z.string().uuid().optional(),
        description: zod_1.z.string().optional(),
        short_description: zod_1.z.string().optional(),
        sku: zod_1.z.string().optional(),
        weight_grams: zod_1.z.number().int().min(0).optional(),
        is_featured: zod_1.z.boolean().optional(),
        is_new: zod_1.z.boolean().optional(),
        is_active: zod_1.z.boolean().optional(),
        meta_title: zod_1.z.string().optional(),
        meta_description: zod_1.z.string().optional()
    })
});
exports.updateProductSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(3).optional(),
        price: zod_1.z.number().min(0).optional(),
        original_price: zod_1.z.number().min(0).optional(),
        category_id: zod_1.z.string().uuid().optional(),
        brand_id: zod_1.z.string().uuid().optional(),
        description: zod_1.z.string().optional(),
        short_description: zod_1.z.string().optional(),
        sku: zod_1.z.string().optional(),
        weight_grams: zod_1.z.number().int().min(0).optional(),
        is_featured: zod_1.z.boolean().optional(),
        is_new: zod_1.z.boolean().optional(),
        is_active: zod_1.z.boolean().optional(),
        meta_title: zod_1.z.string().optional(),
        meta_description: zod_1.z.string().optional()
    })
});
/**
 * AdminProductController - Handles product CRUD for admin
 */
class AdminProductController {
    /**
     * GET /api/v1/admin/products
     */
    static async getProducts(req, res) {
        try {
            const pagination = {
                page: parseInt(req.query.page) || 1,
                limit: parseInt(req.query.limit) || 20
            };
            const filters = {
                q: req.query.q,
                category_id: req.query.category_id,
                brand_id: req.query.brand_id,
                is_active: req.query.is_active === 'true' ? true : req.query.is_active === 'false' ? false : undefined
            };
            if (pagination.limit > 100)
                pagination.limit = 100;
            const [products, total] = await Promise.all([
                AdminProductModel_1.AdminProductModel.findAll(pagination, filters),
                AdminProductModel_1.AdminProductModel.count(filters)
            ]);
            (0, helpers_1.successResponse)(res, products, 'Lấy danh sách sản phẩm thành công', 200, {
                total,
                page: pagination.page,
                limit: pagination.limit
            });
        }
        catch (error) {
            console.error('Error fetching products:', error);
            (0, helpers_1.errorResponse)(res, 'Lỗi lấy danh sách sản phẩm', 500);
        }
    }
    /**
     * GET /api/v1/admin/products/:id
     */
    static async getProduct(req, res) {
        try {
            const { id } = req.params;
            const product = await AdminProductModel_1.AdminProductModel.findById(id);
            if (!product) {
                (0, helpers_1.errorResponse)(res, 'Sản phẩm không tồn tại', 404);
                return;
            }
            (0, helpers_1.successResponse)(res, product, 'Lấy chi tiết sản phẩm thành công');
        }
        catch (error) {
            console.error('Error fetching product:', error);
            (0, helpers_1.errorResponse)(res, 'Lỗi lấy chi tiết sản phẩm', 500);
        }
    }
    /**
     * POST /api/v1/admin/products
     */
    static async createProduct(req, res) {
        try {
            const product = await AdminProductModel_1.AdminProductModel.create(req.body);
            (0, helpers_1.successResponse)(res, product, 'Tạo sản phẩm thành công', 201);
        }
        catch (error) {
            console.error('Error creating product:', error);
            if (error.code === '23505') {
                (0, helpers_1.errorResponse)(res, 'Slug hoặc SKU đã tồn tại', 400);
                return;
            }
            (0, helpers_1.errorResponse)(res, 'Lỗi tạo sản phẩm', 500);
        }
    }
    /**
     * PUT /api/v1/admin/products/:id
     */
    static async updateProduct(req, res) {
        try {
            const { id } = req.params;
            const product = await AdminProductModel_1.AdminProductModel.update(id, req.body);
            if (!product) {
                (0, helpers_1.errorResponse)(res, 'Sản phẩm không tồn tại', 404);
                return;
            }
            (0, helpers_1.successResponse)(res, product, 'Cập nhật sản phẩm thành công');
        }
        catch (error) {
            console.error('Error updating product:', error);
            if (error.code === '23505') {
                (0, helpers_1.errorResponse)(res, 'Slug hoặc SKU đã tồn tại', 400);
                return;
            }
            (0, helpers_1.errorResponse)(res, 'Lỗi cập nhật sản phẩm', 500);
        }
    }
    /**
     * DELETE /api/v1/admin/products/:id
     */
    static async deleteProduct(req, res) {
        try {
            const { id } = req.params;
            const result = await AdminProductModel_1.AdminProductModel.delete(id);
            if (!result) {
                (0, helpers_1.errorResponse)(res, 'Sản phẩm không tồn tại', 404);
                return;
            }
            (0, helpers_1.successResponse)(res, { id }, 'Xóa sản phẩm thành công');
        }
        catch (error) {
            console.error('Error deleting product:', error);
            (0, helpers_1.errorResponse)(res, 'Lỗi xóa sản phẩm', 500);
        }
    }
}
exports.AdminProductController = AdminProductController;
//# sourceMappingURL=AdminProductController.js.map