/**
 * Admin Dashboard View - Render admin dashboard components
 */
import type { DashboardStats } from "../../models/Dashboard.js";
import type { AdminProduct, AdminProductImage, AdminProductVariant, AdminGift, AdminCategory, AdminBrand, AdminGiftFull } from "../../models/AdminProduct.js";
/**
 * Render sidebar navigation
 */
export declare function renderAdminSidebar(activePage?: string): string;
/**
 * Render stats cards
 */
export declare function renderStatsCards(stats: DashboardStats): string;
/**
 * Render recent orders table
 */
export declare function renderRecentOrders(orders: DashboardStats["recentOrders"]): string;
/**
 * Render top products
 */
export declare function renderTopProducts(products: DashboardStats["topProducts"]): string;
/**
 * Render products table (admin)
 */
export declare function renderProductsTable(products: AdminProduct[]): string;
/**
 * Render pagination
 */
export declare function renderPagination(current: number, total: number): string;
/**
 * Render orders table (admin)
 */
export declare function renderOrdersTable(orders: Array<{
    id: string;
    order_number: string;
    user_name: string;
    total_amount: number;
    status: string;
    payment_status: string;
    created_at: string;
}>): string;
/**
 * Render order detail (modal content)
 */
export declare function renderOrderDetail(order: {
    id: string;
    order_number: string;
    user_name: string;
    user_email: string;
    status: string;
    total_amount: number;
    shipping_address: string;
    payment_method: string;
    payment_status: string;
    note?: string;
    items?: Array<{
        product_name: string;
        quantity: number;
        price: number;
        subtotal: number;
    }>;
    created_at: string;
}): string;
type TabName = "info" | "images" | "variants" | "gifts";
/**
 * Render tab navigation bar
 */
export declare function renderProductTabs(activeTab: TabName, isEdit: boolean): string;
/**
 * Render product edit modal content (top-level wrapper with tabs)
 */
export declare function renderProductEditForm(product?: AdminProduct, categories?: Array<{
    id: string;
    name: string;
}>, brands?: Array<{
    id: string;
    name: string;
}>): string;
/**
 * Tab 1: Product Info form
 */
export declare function renderProductInfoTab(product?: AdminProduct, categories?: Array<{
    id: string;
    name: string;
}>, brands?: Array<{
    id: string;
    name: string;
}>): string;
/**
 * Render the full images tab content
 */
export declare function renderProductImagesTab(images: AdminProductImage[]): string;
/**
 * Legacy render for backward compat (used by dashboard top products etc.)
 */
export declare function renderProductImages(images: Array<{
    id?: string;
    image_url: string;
    is_primary?: boolean;
}>): string;
/**
 * Render the full variants tab content
 */
export declare function renderProductVariantsTab(variants: AdminProductVariant[]): string;
/**
 * Render the full gifts tab content
 */
export declare function renderProductGiftsTab(productGifts: any[], allGifts: AdminGift[]): string;
/**
 * Render categories table
 */
export declare function renderCategoriesTable(categories: AdminCategory[]): string;
/**
 * Render category edit form (inside modal)
 */
export declare function renderCategoryEditForm(category?: AdminCategory): string;
/**
 * Render brands table
 */
export declare function renderBrandsTable(brands: AdminBrand[]): string;
/**
 * Render brand edit form (inside modal)
 */
export declare function renderBrandEditForm(brand?: AdminBrand): string;
/**
 * Render gifts management table
 */
export declare function renderGiftsTable(gifts: AdminGiftFull[]): string;
/**
 * Render gift edit form (inside modal)
 */
export declare function renderGiftEditForm(gift?: AdminGiftFull): string;
declare const _default: {
    renderAdminSidebar: typeof renderAdminSidebar;
    renderStatsCards: typeof renderStatsCards;
    renderRecentOrders: typeof renderRecentOrders;
    renderTopProducts: typeof renderTopProducts;
    renderProductsTable: typeof renderProductsTable;
    renderPagination: typeof renderPagination;
    renderOrdersTable: typeof renderOrdersTable;
    renderOrderDetail: typeof renderOrderDetail;
    renderProductEditForm: typeof renderProductEditForm;
    renderProductImages: typeof renderProductImages;
    renderProductTabs: typeof renderProductTabs;
    renderProductInfoTab: typeof renderProductInfoTab;
    renderProductImagesTab: typeof renderProductImagesTab;
    renderProductVariantsTab: typeof renderProductVariantsTab;
    renderProductGiftsTab: typeof renderProductGiftsTab;
    renderCategoriesTable: typeof renderCategoriesTable;
    renderCategoryEditForm: typeof renderCategoryEditForm;
    renderBrandsTable: typeof renderBrandsTable;
    renderBrandEditForm: typeof renderBrandEditForm;
    renderGiftsTable: typeof renderGiftsTable;
    renderGiftEditForm: typeof renderGiftEditForm;
};
export default _default;
//# sourceMappingURL=DashboardView.d.ts.map