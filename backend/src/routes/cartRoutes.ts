import { Router } from "express";
import { CartController } from "../controllers/CartController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

// Protect all cart routes
router.use(authMiddleware);

router.get("/", CartController.getCart);
router.post("/", CartController.addItem);
router.put("/", CartController.updateQuantity);
router.delete("/:productId", CartController.removeItem);
router.delete("/", CartController.clearCart);

export default router;
