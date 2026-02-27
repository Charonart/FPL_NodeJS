/**
 * Product Card View - Render product card component
 */
import type { Product } from "../models/Product.js";
/**
 * Render a product card
 */
export declare function renderProductCard(product: Product): string;
/**
 * Render a grid of product cards
 */
export declare function renderProductGrid(products: Product[], columns?: number): string;
declare const _default: {
    renderProductCard: typeof renderProductCard;
    renderProductGrid: typeof renderProductGrid;
};
export default _default;
//# sourceMappingURL=ProductCardView.d.ts.map