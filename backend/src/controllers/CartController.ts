import { Request, Response } from "express";
import { CartModel } from "../models/CartModel";

export class CartController {
  /**
   * Get user's cart
   */
  static async getCart(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      const items = await CartModel.getCartItems(userId);

      res.json({
        status: "success",
        data: items,
      });
    } catch (error) {
      console.error("Error in getCart:", error);
      res
        .status(500)
        .json({ status: "error", message: "Internal server error" });
    }
  }

  /**
   * Add item to cart
   */
  static async addItem(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      const { productId, quantity } = req.body;

      if (!productId || quantity == null || quantity <= 0) {
        return res
          .status(400)
          .json({ status: "error", message: "Invalid product or quantity" });
      }

      await CartModel.addItem(userId, productId, quantity);
      const items = await CartModel.getCartItems(userId);

      res.status(201).json({
        status: "success",
        message: "Item added to cart",
        data: items,
      });
    } catch (error) {
      console.error("Error in addItem:", error);
      res
        .status(500)
        .json({ status: "error", message: "Internal server error" });
    }
  }

  /**
   * Update item quantity
   */
  static async updateQuantity(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      const { productId, quantity } = req.body;

      if (!productId || quantity == null) {
        return res
          .status(400)
          .json({ status: "error", message: "Invalid data" });
      }

      await CartModel.updateQuantity(userId, productId, quantity);
      const items = await CartModel.getCartItems(userId);

      res.json({
        status: "success",
        message: "Cart updated",
        data: items,
      });
    } catch (error) {
      console.error("Error in updateQuantity:", error);
      res
        .status(500)
        .json({ status: "error", message: "Internal server error" });
    }
  }

  /**
   * Remove an item from cart
   */
  static async removeItem(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      const { productId } = req.params;

      if (!productId) {
        return res
          .status(400)
          .json({ status: "error", message: "Product ID required" });
      }

      await CartModel.removeItem(userId, productId);
      const items = await CartModel.getCartItems(userId);

      res.json({
        status: "success",
        message: "Item removed",
        data: items,
      });
    } catch (error) {
      console.error("Error in removeItem:", error);
      res
        .status(500)
        .json({ status: "error", message: "Internal server error" });
    }
  }

  /**
   * Clear entire cart
   */
  static async clearCart(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;

      await CartModel.clearCart(userId);
      const items = await CartModel.getCartItems(userId);

      res.json({
        status: "success",
        message: "Cart cleared",
        data: items,
      });
    } catch (error) {
      console.error("Error in clearCart:", error);
      res
        .status(500)
        .json({ status: "error", message: "Internal server error" });
    }
  }
}
