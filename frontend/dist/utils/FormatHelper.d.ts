/**
 * Format Helper - Utility functions cho formatting
 */
/**
 * Format price to Vietnamese currency
 */
export declare function formatPrice(price: number): string;
/**
 * Format price without currency symbol
 */
export declare function formatNumber(num: number): string;
/**
 * Calculate discount percentage
 */
export declare function calcDiscount(originalPrice: number, salePrice: number): number;
/**
 * Format date to Vietnamese locale
 */
export declare function formatDate(dateString: string): string;
/**
 * Format relative time (e.g., "2 ngày trước")
 */
export declare function formatRelativeTime(dateString: string): string;
/**
 * Truncate text with ellipsis
 */
export declare function truncate(text: string, maxLength: number): string;
/**
 * Slugify text
 */
export declare function slugify(text: string): string;
declare const _default: {
    formatPrice: typeof formatPrice;
    formatNumber: typeof formatNumber;
    calcDiscount: typeof calcDiscount;
    formatDate: typeof formatDate;
    formatRelativeTime: typeof formatRelativeTime;
    truncate: typeof truncate;
    slugify: typeof slugify;
};
export default _default;
//# sourceMappingURL=FormatHelper.d.ts.map