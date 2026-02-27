"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductController = void 0;
const ProductModel_1 = require("../models/ProductModel");
const helpers_1 = require("../utils/helpers");
/**
 * ProductController - Handles product-related API requests
 */
class ProductController {
    /**
     * GET /api/v1/products
     * Get products with filters and pagination
     * Query params: q, category, brand, sort, limit, page, featured, new
     */
    static async getProducts(req, res) {
        try {
            // Parse query params
            const filters = {
                q: req.query.q,
                category: req.query.category,
                brand: req.query.brand,
                sort: req.query.sort,
                is_featured: req.query.featured === 'true',
                is_new: req.query.new === 'true',
            };
            const pagination = {
                page: parseInt(req.query.page) || 1,
                limit: parseInt(req.query.limit) || 10,
            };
            // Limit max items per page
            if (pagination.limit > 100) {
                pagination.limit = 100;
            }
            // Fetch products and total count
            const [products, total] = await Promise.all([
                ProductModel_1.ProductModel.findAll(filters, pagination),
                ProductModel_1.ProductModel.count(filters),
            ]);
            (0, helpers_1.successResponse)(res, products, 'Lấy danh sách sản phẩm thành công', 200, {
                total,
                page: pagination.page,
                limit: pagination.limit,
            });
        }
        catch (error) {
            console.error('Error fetching products:', error);
            (0, helpers_1.errorResponse)(res, 'Failed to fetch products', 500);
        }
    }
    /**
     * GET /api/v1/products/:slug
     * Get single product by slug
     */
    static async getProductBySlug(req, res) {
        try {
            const { slug } = req.params;
            const product = await ProductModel_1.ProductModel.findBySlug(slug);
            if (!product) {
                (0, helpers_1.errorResponse)(res, 'Product not found', 404);
                return;
            }
            (0, helpers_1.successResponse)(res, product, 'Lấy chi tiết sản phẩm thành công');
        }
        catch (error) {
            console.error('Error fetching product:', error);
            (0, helpers_1.errorResponse)(res, 'Failed to fetch product', 500);
        }
    }
}
exports.ProductController = ProductController;
//# sourceMappingURL=ProductController.js.map