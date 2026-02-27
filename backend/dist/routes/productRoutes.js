"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ProductController_1 = require("../controllers/ProductController");
const router = (0, express_1.Router)();
// GET /api/v1/products - Get products with filters and pagination
router.get('/', ProductController_1.ProductController.getProducts);
// GET /api/v1/products/:slug - Get product by slug
router.get('/:slug', ProductController_1.ProductController.getProductBySlug);
exports.default = router;
//# sourceMappingURL=productRoutes.js.map