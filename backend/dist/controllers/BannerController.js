"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BannerController = void 0;
const BannerModel_1 = require("../models/BannerModel");
const helpers_1 = require("../utils/helpers");
/**
 * BannerController - Handles banner/CMS-related API requests
 */
class BannerController {
    /**
     * GET /api/v1/banners
     * Get banners
     * Query params: position (e.g., 'home_top', 'home_middle')
     */
    static async getBanners(req, res) {
        try {
            const position = req.query.position;
            let banners;
            if (position) {
                banners = await BannerModel_1.BannerModel.findByPosition(position);
            }
            else {
                banners = await BannerModel_1.BannerModel.findAll();
            }
            (0, helpers_1.successResponse)(res, banners, 'Lấy danh sách banner thành công');
        }
        catch (error) {
            console.error('Error fetching banners:', error);
            (0, helpers_1.errorResponse)(res, 'Failed to fetch banners', 500);
        }
    }
    /**
     * GET /api/v1/banners/:id
     * Get banner by ID
     */
    static async getBannerById(req, res) {
        try {
            const { id } = req.params;
            const banner = await BannerModel_1.BannerModel.findById(id);
            if (!banner) {
                (0, helpers_1.errorResponse)(res, 'Banner not found', 404);
                return;
            }
            (0, helpers_1.successResponse)(res, banner);
        }
        catch (error) {
            console.error('Error fetching banner:', error);
            (0, helpers_1.errorResponse)(res, 'Failed to fetch banner', 500);
        }
    }
}
exports.BannerController = BannerController;
//# sourceMappingURL=BannerController.js.map