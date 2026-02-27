/**
 * Image Helper - Xử lý URL ảnh (External URL vs Server Upload)
 */
/**
 * Get image source URL
 * - External URLs (http/https) → use as-is
 * - Server uploads (/uploads/...) → prepend API base URL
 */
export declare function getImageSrc(imageUrl: string | null | undefined): string;
/**
 * Get product primary image or first image
 * Handles both formats:
 *  - flat `image` string (from public API)
 *  - `images` array (from admin API)
 */
export declare function getProductImage(product: {
    image?: string | null;
    images?: Array<{
        image_url: string;
        is_primary?: boolean;
    }>;
}): string;
/**
 * Get brand logo
 */
export declare function getBrandLogo(logoUrl: string | null | undefined): string;
/**
 * Get banner image
 */
export declare function getBannerImage(imageUrl: string | null | undefined): string;
declare const _default: {
    getImageSrc: typeof getImageSrc;
    getProductImage: typeof getProductImage;
    getBrandLogo: typeof getBrandLogo;
    getBannerImage: typeof getBannerImage;
};
export default _default;
//# sourceMappingURL=ImageHelper.d.ts.map