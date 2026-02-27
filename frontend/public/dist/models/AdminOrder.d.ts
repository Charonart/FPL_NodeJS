/**
 * Admin Order Model
 */
export interface AdminOrderItem {
    id: string;
    product_name: string;
    product_image?: string;
    quantity: number;
    price: number;
    subtotal: number;
}
export interface AdminOrder {
    id: string;
    order_number: string;
    user_id: string;
    user_name: string;
    user_email: string;
    status: "pending" | "processing" | "shipping" | "completed" | "cancelled";
    total_amount: number;
    shipping_address: string;
    payment_method: string;
    payment_status: string;
    note?: string;
    items?: AdminOrderItem[];
    created_at: string;
    updated_at: string;
}
//# sourceMappingURL=AdminOrder.d.ts.map