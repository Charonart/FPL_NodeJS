import { Router } from "express";
import authRoutes from "./authRoutes";
import adminRoutes from "./adminRoutes";
import searchRoutes from "./searchRoutes";
import productRoutes from "./productRoutes";
import categoryRoutes from "./categoryRoutes";
import brandRoutes from "./brandRoutes";
import bannerRoutes from "./bannerRoutes";
import cartRoutes from "./cartRoutes";
import orderRoutes from "./orderRoutes";

const router = Router();

// API v1 Routes
router.use("/auth", authRoutes);
router.use("/admin", adminRoutes);
router.use("/search", searchRoutes);
router.use("/products", productRoutes);
router.use("/categories", categoryRoutes);
router.use("/brands", brandRoutes);
router.use("/banners", bannerRoutes);
router.use("/cart", cartRoutes);
router.use("/orders", orderRoutes);

export default router;
