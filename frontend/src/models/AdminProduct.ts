/**
 * Admin Product Models & Interfaces
 */

// ============================================
// Product Image
// ============================================

export interface AdminProductImage {
  id: string;
  product_id: string;
  variant_id: string | null;
  image_url: string;
  is_primary: boolean;
  alt_text: string | null;
  display_order: number;
  created_at: string;
}

export interface ImageInput {
  image_url: string;
  variant_id?: string;
  is_primary?: boolean;
  alt_text?: string;
  display_order?: number;
}

// ============================================
// Product Variant
// ============================================

export interface AdminProductVariant {
  id: string;
  product_id: string;
  sku: string | null;
  color: string | null;
  size: string | null;
  capacity: string | null;
  price_override: number | null;
  stock_quantity: number;
  is_active: boolean;
  created_at: string;
}

export interface VariantInput {
  sku?: string;
  color?: string;
  size?: string;
  capacity?: string;
  price_override?: number;
  stock_quantity: number;
  is_active?: boolean;
}

// ============================================
// Product Gift (for product-gift association)
// ============================================

export interface AdminGift {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  gift_type: string;
  is_active: boolean;
}

export interface AdminProductGift {
  id: string;
  gift_id: string;
  gift: AdminGift;
}

// ============================================
// Category (standalone entity)
// ============================================

export interface AdminCategory {
  id: string;
  name: string;
  slug: string;
  icon_name: string | null;
  show_on_home: boolean;
  priority: number;
  is_active: boolean;
  product_count: number;
  created_at: string;
}

export interface AdminCategoryInput {
  name: string;
  slug?: string;
  icon_name?: string;
  show_on_home?: boolean;
  priority?: number;
  is_active?: boolean;
}

export interface AdminCategoryListParams {
  page?: number;
  limit?: number;
  q?: string;
  is_active?: boolean;
}

// ============================================
// Brand (standalone entity)
// ============================================

export interface AdminBrand {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  featured: boolean;
  is_active: boolean;
  product_count: number;
  created_at: string;
}

export interface AdminBrandInput {
  name: string;
  slug?: string;
  logo_url?: string;
  featured?: boolean;
  is_active?: boolean;
}

export interface AdminBrandListParams {
  page?: number;
  limit?: number;
  q?: string;
  is_active?: boolean;
}

// ============================================
// Gift (standalone entity)
// ============================================

export interface AdminGiftFull {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  gift_type: string;
  min_order_value: number;
  max_quantity_per_order: number | null;
  total_quantity: number | null;
  remaining_quantity: number | null;
  start_date: string | null;
  end_date: string | null;
  is_active: boolean;
  product_count: number;
  created_at: string;
  updated_at: string;
}

export interface AdminGiftInput {
  name: string;
  description?: string;
  image_url?: string;
  gift_type?: string;
  min_order_value?: number;
  max_quantity_per_order?: number;
  total_quantity?: number;
  remaining_quantity?: number;
  start_date?: string;
  end_date?: string;
  is_active?: boolean;
}

export interface AdminGiftListParams {
  page?: number;
  limit?: number;
  q?: string;
  is_active?: boolean;
  gift_type?: string;
}

// ============================================
// Product
// ============================================

export interface AdminProduct {
  id: string;
  name: string;
  slug: string;
  sku: string | null;
  price: number;
  original_price: number | null;
  description?: string;
  short_description?: string;
  weight_grams?: number;
  meta_title?: string;
  meta_description?: string;
  is_active: boolean;
  is_featured: boolean;
  is_new: boolean;
  sold_count: number;
  created_at: string;
  brand?: { name: string };
  category?: { name: string };
  images?: AdminProductImage[];
}

export interface AdminProductInput {
  name: string;
  slug?: string;
  sku?: string;
  price: number;
  original_price?: number;
  description?: string;
  short_description?: string;
  weight_grams?: number;
  meta_title?: string;
  meta_description?: string;
  is_active?: boolean;
  is_featured?: boolean;
  is_new?: boolean;
  category_id?: string;
  brand_id?: string;
}

export interface AdminProductListParams {
  page?: number;
  limit?: number;
  q?: string;
  category_id?: string;
  is_active?: boolean;
}
