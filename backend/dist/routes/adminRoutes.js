"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const AdminController_1 = require("../controllers/AdminController");
const AdminProductController_1 = require("../controllers/AdminProductController");
const AdminVariantController_1 = require("../controllers/AdminVariantController");
const AdminImageController_1 = require("../controllers/AdminImageController");
const AdminGiftController_1 = require("../controllers/AdminGiftController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const validationMiddleware_1 = require("../middleware/validationMiddleware");
const router = (0, express_1.Router)();
// All admin routes require authentication + admin privileges
router.use(authMiddleware_1.authMiddleware, authMiddleware_1.adminMiddleware);
// ====== Dashboard ======
router.get('/stats', AdminController_1.AdminController.getStats);
router.get('/orders/recent', AdminController_1.AdminController.getRecentOrders);
// ====== Products ======
router.get('/products', AdminProductController_1.AdminProductController.getProducts);
router.get('/products/:id', AdminProductController_1.AdminProductController.getProduct);
router.post('/products', (0, validationMiddleware_1.validate)(AdminProductController_1.createProductSchema), AdminProductController_1.AdminProductController.createProduct);
router.put('/products/:id', (0, validationMiddleware_1.validate)(AdminProductController_1.updateProductSchema), AdminProductController_1.AdminProductController.updateProduct);
router.delete('/products/:id', AdminProductController_1.AdminProductController.deleteProduct);
// ====== Variants ======
router.get('/products/:productId/variants', AdminVariantController_1.AdminVariantController.getVariants);
router.post('/products/:productId/variants', (0, validationMiddleware_1.validate)(AdminVariantController_1.createVariantSchema), AdminVariantController_1.AdminVariantController.createVariant);
router.put('/variants/:id', (0, validationMiddleware_1.validate)(AdminVariantController_1.updateVariantSchema), AdminVariantController_1.AdminVariantController.updateVariant);
router.delete('/variants/:id', AdminVariantController_1.AdminVariantController.deleteVariant);
// ====== Images ======
router.get('/products/:productId/images', AdminImageController_1.AdminImageController.getImages);
router.post('/products/:productId/images', (0, validationMiddleware_1.validate)(AdminImageController_1.createImageSchema), AdminImageController_1.AdminImageController.createImage);
router.put('/images/:id', (0, validationMiddleware_1.validate)(AdminImageController_1.updateImageSchema), AdminImageController_1.AdminImageController.updateImage);
router.put('/images/:id/primary', AdminImageController_1.AdminImageController.setPrimary);
router.delete('/images/:id', AdminImageController_1.AdminImageController.deleteImage);
// ====== Gifts ======
router.get('/gifts', AdminGiftController_1.AdminGiftController.getAllGifts);
router.get('/products/:productId/gifts', AdminGiftController_1.AdminGiftController.getGifts);
router.post('/products/:productId/gifts', (0, validationMiddleware_1.validate)(AdminGiftController_1.addGiftSchema), AdminGiftController_1.AdminGiftController.addGift);
router.delete('/products/:productId/gifts/:giftId', AdminGiftController_1.AdminGiftController.removeGift);
exports.default = router;
//# sourceMappingURL=adminRoutes.js.map