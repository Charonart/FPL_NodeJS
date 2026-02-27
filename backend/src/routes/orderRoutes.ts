import { Router } from "express";
import { OrderController } from "../controllers/OrderController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

// Create new order (checkout)
router.post("/", authMiddleware, OrderController.createOrder);

// Get specific user order details
router.get("/:id", authMiddleware, OrderController.getUserOrderById);

// Get all orders for the current user
router.get("/", authMiddleware, OrderController.getUserOrders);

export default router;
