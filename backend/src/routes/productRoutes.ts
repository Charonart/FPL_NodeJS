import { Router } from "express";
import { ProductController } from "../controllers/ProductController";

const router = Router();

// GET /api/v1/products - Get products with filters and pagination
router.get("/", ProductController.getProducts);

// GET /api/v1/products/id/:id - Get product by ID
router.get("/id/:id", ProductController.getProductById);

// GET /api/v1/products/:slug - Get product by slug
router.get("/:slug", ProductController.getProductBySlug);

export default router;
