import { Request, Response } from 'express';
/**
 * AdminController - Handles admin dashboard API requests
 */
export declare class AdminController {
    /**
     * GET /api/v1/admin/stats
     * Get dashboard statistics
     */
    static getStats(req: Request, res: Response): Promise<void>;
    /**
     * GET /api/v1/admin/orders/recent
     * Get recent orders
     */
    static getRecentOrders(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=AdminController.d.ts.map