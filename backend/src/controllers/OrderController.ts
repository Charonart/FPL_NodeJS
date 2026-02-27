import { Request, Response } from "express";
import OrderModel from "../models/OrderModel";

export class OrderController {
  /**
   * Create a new order
   * POST /api/v1/orders
   */
  static async createOrder(req: Request, res: Response): Promise<void> {
    try {
      // req.user is set by authMiddleware
      const userId = (req as any).user.id;

      const {
        customer_name,
        customer_email,
        customer_phone,
        shipping_address,
        subtotal,
        shipping_fee,
        discount_amount,
        total_amount,
        customer_note,
        shipping_method,
        payment_method,
        items,
      } = req.body;

      if (!items || items.length === 0) {
        res.status(400).json({
          status: "error",
          message: "Order items cannot be empty",
        });
        return;
      }

      // Generate order number
      const orderNumber = `BRT-${Date.now().toString(36).toUpperCase()}`;

      const orderData = {
        user_id: userId,
        order_number: orderNumber,
        customer_name,
        customer_email,
        customer_phone,
        shipping_address,
        subtotal,
        shipping_fee: shipping_fee || 0,
        discount_amount: discount_amount || 0,
        total_amount,
        customer_note,
        shipping_method,
        payment_method: payment_method || "cod",
        items,
      };

      const newOrder = await OrderModel.createOrder(orderData);

      res.status(201).json({
        status: "success",
        message: "Order created successfully",
        data: newOrder,
      });
    } catch (error) {
      console.error("[OrderController] Error creating order:", error);
      res.status(500).json({
        status: "error",
        message: "Failed to create order",
      });
    }
  }

  /**
   * Get all orders for the current user
   * GET /api/v1/orders/me
   */
  static async getUserOrders(req: Request, res: Response): Promise<void> {
    try {
      const userId = (req as any).user.id;
      const orders = await OrderModel.getUserOrders(userId);

      res.status(200).json({
        status: "success",
        data: orders,
      });
    } catch (error) {
      console.error("[OrderController] Error fetching user orders:", error);
      res.status(500).json({
        status: "error",
        message: "Failed to fetch user orders",
      });
    }
  }

  /**
   * Get specific order details for the current user
   * GET /api/v1/orders/:id
   */
  static async getUserOrderById(req: Request, res: Response): Promise<void> {
    try {
      const userId = (req as any).user.id;
      const orderId = req.params.id;

      const order = await OrderModel.getUserOrderById(userId, orderId);

      if (!order) {
        res.status(404).json({
          status: "error",
          message: "Order not found or does not belong to you",
        });
        return;
      }

      res.status(200).json({
        status: "success",
        data: order,
      });
    } catch (error) {
      console.error("[OrderController] Error fetching order detail:", error);
      res.status(500).json({
        status: "error",
        message: "Failed to fetch order details",
      });
    }
  }
}

export default OrderController;
