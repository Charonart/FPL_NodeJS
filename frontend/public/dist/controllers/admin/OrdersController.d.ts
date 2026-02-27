/**
 * Orders Controller - Logic cho Admin Orders Management
 */
declare class OrdersController {
    private tableContainer;
    private paginationContainer;
    private statusFilter;
    private modal;
    private modalContent;
    private currentPage;
    private totalPages;
    private currentStatus;
    private currentOrderId;
    /**
     * Initialize orders page
     */
    init(): Promise<void>;
    /**
     * Load orders with current filters
     */
    private loadOrders;
    /**
     * Setup event listeners
     */
    private setupEventListeners;
    /**
     * Show order detail modal
     */
    private showOrderDetail;
    /**
     * Close modal
     */
    private closeModal;
    /**
     * Update order status
     */
    private updateOrderStatus;
}
export declare const ordersController: OrdersController;
export default OrdersController;
//# sourceMappingURL=OrdersController.d.ts.map