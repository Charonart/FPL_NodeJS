"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const BannerController_1 = require("../controllers/BannerController");
const router = (0, express_1.Router)();
// GET /api/v1/banners - Get banners (optionally by position)
router.get('/', BannerController_1.BannerController.getBanners);
// GET /api/v1/banners/:id - Get banner by ID
router.get('/:id', BannerController_1.BannerController.getBannerById);
exports.default = router;
//# sourceMappingURL=bannerRoutes.js.map