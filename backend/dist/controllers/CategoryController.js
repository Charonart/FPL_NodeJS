"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryController = void 0;
const CategoryModel_1 = require("../models/CategoryModel");
const helpers_1 = require("../utils/helpers");
/**
 * CategoryController - Handles category-related API requests
 */
class CategoryController {
    /**
     * GET /api/v1/categories
     * Get all categories
     * Query params: home_only (boolean)
     */
    static async getCategories(req, res) {
        try {
            const showOnHomeOnly = req.query.home_only === 'true';
            const categories = await CategoryModel_1.CategoryModel.findAll(showOnHomeOnly);
            (0, helpers_1.successResponse)(res, categories, 'Lấy danh sách danh mục thành công');
        }
        catch (error) {
            console.error('Error fetching categories:', error);
            (0, helpers_1.errorResponse)(res, 'Failed to fetch categories', 500);
        }
    }
    /**
     * GET /api/v1/categories/:slug
     * Get category by slug
     */
    static async getCategoryBySlug(req, res) {
        try {
            const { slug } = req.params;
            const category = await CategoryModel_1.CategoryModel.findBySlug(slug);
            if (!category) {
                (0, helpers_1.errorResponse)(res, 'Category not found', 404);
                return;
            }
            (0, helpers_1.successResponse)(res, category);
        }
        catch (error) {
            console.error('Error fetching category:', error);
            (0, helpers_1.errorResponse)(res, 'Failed to fetch category', 500);
        }
    }
}
exports.CategoryController = CategoryController;
//# sourceMappingURL=CategoryController.js.map