"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const CategoryController_1 = require("../controllers/CategoryController");
const router = (0, express_1.Router)();
// GET /api/v1/categories - Get all categories
router.get('/', CategoryController_1.CategoryController.getCategories);
// GET /api/v1/categories/:slug - Get category by slug
router.get('/:slug', CategoryController_1.CategoryController.getCategoryBySlug);
exports.default = router;
//# sourceMappingURL=categoryRoutes.js.map