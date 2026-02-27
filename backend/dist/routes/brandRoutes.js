"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const BrandController_1 = require("../controllers/BrandController");
const router = (0, express_1.Router)();
// GET /api/v1/brands - Get all brands
router.get('/', BrandController_1.BrandController.getBrands);
// GET /api/v1/brands/:slug - Get brand by slug
router.get('/:slug', BrandController_1.BrandController.getBrandBySlug);
exports.default = router;
//# sourceMappingURL=brandRoutes.js.map