/**
 * Product Model - Types và interfaces cho Product
 */
export interface ProductImage {
    id: string;
    product_id: string;
    image_url: string;
    alt_text: string | null;
    is_primary: boolean;
    sort_order: number;
}
export interface ProductVariant {
    id: string;
    product_id: string;
    sku: string;
    name: string;
    price: number;
    original_price: number | null;
    stock_quantity: number;
    color: string | null;
    size: string | null;
    is_active: boolean;
}
export interface ProductGift {
    id: string;
    name: string;
    description: string | null;
    image_url: string | null;
    gift_type: "item" | "voucher" | "discount";
    total_quantity: number | null;
    remaining_quantity: number | null;
    start_date: string | null;
    end_date: string | null;
    is_active: boolean;
}
export interface Product {
    id: string;
    name: string;
    slug: string;
    sku: string | null;
    brand_id: string | null;
    category_id: string | null;
    price: number;
    original_price: number | null;
    description: string | null;
    short_description: string | null;
    weight_grams: number | null;
    sold_count: number;
    view_count: number;
    is_featured: boolean;
    is_new: boolean;
    is_active: boolean;
    meta_title: string | null;
    meta_description: string | null;
    created_at: string;
    updated_at: string;
    published_at: string | null;
    brand?: {
        id: string;
        name: string;
        slug: string;
        logo_url: string | null;
    };
    category?: {
        id: string;
        name: string;
        slug: string;
    };
    image?: string | null;
    images?: ProductImage[];
    variants?: ProductVariant[];
    gifts?: ProductGift[];
}
export interface ProductListParams {
    page?: number;
    limit?: number;
    sort?: "newest" | "oldest" | "price_asc" | "price_desc" | "bestseller";
    featured?: boolean;
    category_id?: string;
    brand_id?: string;
    category?: string;
    brand?: string;
    min_price?: number;
    max_price?: number;
    q?: string;
}
export interface ProductListResponse {
    products: Product[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}
//# sourceMappingURL=Product.d.ts.map