"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BrandController = void 0;
const BrandModel_1 = require("../models/BrandModel");
const helpers_1 = require("../utils/helpers");
/**
 * BrandController - Handles brand-related API requests
 */
class BrandController {
    /**
     * GET /api/v1/brands
     * Get all brands
     * Query params: featured (boolean)
     */
    static async getBrands(req, res) {
        try {
            const featured = req.query.featured === 'true' ? true : undefined;
            const brands = await BrandModel_1.BrandModel.findAll(featured);
            (0, helpers_1.successResponse)(res, brands, 'Lấy danh sách thương hiệu thành công');
        }
        catch (error) {
            console.error('Error fetching brands:', error);
            (0, helpers_1.errorResponse)(res, 'Failed to fetch brands', 500);
        }
    }
    /**
     * GET /api/v1/brands/:slug
     * Get brand by slug
     */
    static async getBrandBySlug(req, res) {
        try {
            const { slug } = req.params;
            const brand = await BrandModel_1.BrandModel.findBySlug(slug);
            if (!brand) {
                (0, helpers_1.errorResponse)(res, 'Brand not found', 404);
                return;
            }
            (0, helpers_1.successResponse)(res, brand);
        }
        catch (error) {
            console.error('Error fetching brand:', error);
            (0, helpers_1.errorResponse)(res, 'Failed to fetch brand', 500);
        }
    }
}
exports.BrandController = BrandController;
//# sourceMappingURL=BrandController.js.map