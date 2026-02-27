"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authRoutes_1 = __importDefault(require("./authRoutes"));
const adminRoutes_1 = __importDefault(require("./adminRoutes"));
const searchRoutes_1 = __importDefault(require("./searchRoutes"));
const productRoutes_1 = __importDefault(require("./productRoutes"));
const categoryRoutes_1 = __importDefault(require("./categoryRoutes"));
const brandRoutes_1 = __importDefault(require("./brandRoutes"));
const bannerRoutes_1 = __importDefault(require("./bannerRoutes"));
const router = (0, express_1.Router)();
// API v1 Routes
router.use('/auth', authRoutes_1.default);
router.use('/admin', adminRoutes_1.default);
router.use('/search', searchRoutes_1.default);
router.use('/products', productRoutes_1.default);
router.use('/categories', categoryRoutes_1.default);
router.use('/brands', brandRoutes_1.default);
router.use('/banners', bannerRoutes_1.default);
exports.default = router;
//# sourceMappingURL=index.js.map