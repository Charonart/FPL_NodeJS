import { Router } from "express";
import { AdminController } from "../controllers/AdminController";
import {
  AdminProductController,
  createProductSchema,
  updateProductSchema,
} from "../controllers/AdminProductController";
import {
  AdminVariantController,
  createVariantSchema,
  updateVariantSchema,
} from "../controllers/AdminVariantController";
import {
  AdminImageController,
  createImageSchema,
  updateImageSchema,
} from "../controllers/AdminImageController";
import {
  AdminGiftController,
  addGiftSchema,
  createGiftSchema,
  updateGiftSchema,
} from "../controllers/AdminGiftController";
import {
  AdminOrderController,
  updateOrderStatusSchema,
} from "../controllers/AdminOrderController";
import {
  AdminCategoryController,
  createCategorySchema,
  updateCategorySchema,
} from "../controllers/AdminCategoryController";
import {
  AdminBrandController,
  createBrandSchema,
  updateBrandSchema,
} from "../controllers/AdminBrandController";
import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware";
import { validate } from "../middleware/validationMiddleware";

const router = Router();

// All admin routes require authentication + admin privileges
router.use(authMiddleware, adminMiddleware);

// ====== Dashboard ======
router.get("/stats", AdminController.getStats);
router.get("/orders/recent", AdminController.getRecentOrders);

// ====== Products ======
router.get("/products", AdminProductController.getProducts);
router.get("/products/:id", AdminProductController.getProduct);
router.post(
  "/products",
  validate(createProductSchema),
  AdminProductController.createProduct,
);
router.put(
  "/products/:id",
  validate(updateProductSchema),
  AdminProductController.updateProduct,
);
router.patch(
  "/products/:id",
  validate(updateProductSchema),
  AdminProductController.updateProduct,
);
router.delete("/products/:id", AdminProductController.deleteProduct);

// ====== Orders ======
router.get("/orders", AdminOrderController.getOrders);
router.get("/orders/:id", AdminOrderController.getOrder);
router.patch(
  "/orders/:id",
  validate(updateOrderStatusSchema),
  AdminOrderController.updateOrderStatus,
);

// ====== Categories ======
router.get("/categories", AdminCategoryController.getCategories);
router.get("/categories/:id", AdminCategoryController.getCategory);
router.post(
  "/categories",
  validate(createCategorySchema),
  AdminCategoryController.createCategory,
);
router.put(
  "/categories/:id",
  validate(updateCategorySchema),
  AdminCategoryController.updateCategory,
);
router.delete("/categories/:id", AdminCategoryController.deleteCategory);

// ====== Brands ======
router.get("/brands", AdminBrandController.getBrands);
router.get("/brands/:id", AdminBrandController.getBrand);
router.post(
  "/brands",
  validate(createBrandSchema),
  AdminBrandController.createBrand,
);
router.put(
  "/brands/:id",
  validate(updateBrandSchema),
  AdminBrandController.updateBrand,
);
router.delete("/brands/:id", AdminBrandController.deleteBrand);

// ====== Variants ======
router.get("/products/:productId/variants", AdminVariantController.getVariants);
router.post(
  "/products/:productId/variants",
  validate(createVariantSchema),
  AdminVariantController.createVariant,
);
router.put(
  "/variants/:id",
  validate(updateVariantSchema),
  AdminVariantController.updateVariant,
);
router.delete("/variants/:id", AdminVariantController.deleteVariant);

// ====== Images ======
router.get("/products/:productId/images", AdminImageController.getImages);
router.post(
  "/products/:productId/images",
  validate(createImageSchema),
  AdminImageController.createImage,
);
router.put(
  "/images/:id",
  validate(updateImageSchema),
  AdminImageController.updateImage,
);
router.put("/images/:id/primary", AdminImageController.setPrimary);
router.delete("/images/:id", AdminImageController.deleteImage);

// ====== Gifts (Entity CRUD) ======
router.get("/gifts/manage", AdminGiftController.getGiftsPaginated);
router.get("/gifts/:id", AdminGiftController.getGift);
router.post(
  "/gifts/manage",
  validate(createGiftSchema),
  AdminGiftController.createGift,
);
router.put(
  "/gifts/:id",
  validate(updateGiftSchema),
  AdminGiftController.updateGift,
);
router.delete("/gifts/:id", AdminGiftController.deleteGift);

// ====== Gifts (Product Associations) ======
router.get("/gifts", AdminGiftController.getAllGifts);
router.get("/products/:productId/gifts", AdminGiftController.getGifts);
router.post(
  "/products/:productId/gifts",
  validate(addGiftSchema),
  AdminGiftController.addGift,
);
router.delete(
  "/products/:productId/gifts/:giftId",
  AdminGiftController.removeGift,
);

export default router;
