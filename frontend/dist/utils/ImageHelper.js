/**
 * Image Helper - Xử lý URL ảnh (External URL vs Server Upload)
 */
const API_BASE_URL = 'http://localhost:3000';
/**
 * Get image source URL
 * - External URLs (http/https) → use as-is
 * - Server uploads (/uploads/...) → prepend API base URL
 */
export function getImageSrc(imageUrl) {
    if (!imageUrl) {
        return '/assets/placeholder/product.png';
    }
    // External URL - use as-is
    if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) {
        return imageUrl;
    }
    // Server upload - prepend base URL
    return `${API_BASE_URL}${imageUrl}`;
}
/**
 * Get product primary image or first image
 */
export function getProductImage(product) {
    if (!product.images || product.images.length === 0) {
        return '/assets/placeholder/product.png';
    }
    // Find primary image
    const primary = product.images.find(img => img.is_primary);
    if (primary) {
        return getImageSrc(primary.image_url);
    }
    // Fallback to first image
    return getImageSrc(product.images[0].image_url);
}
/**
 * Get brand logo
 */
export function getBrandLogo(logoUrl) {
    if (!logoUrl) {
        return '/assets/placeholder/brand.png';
    }
    return getImageSrc(logoUrl);
}
/**
 * Get banner image
 */
export function getBannerImage(imageUrl) {
    if (!imageUrl) {
        return '/assets/placeholder/banner.png';
    }
    return getImageSrc(imageUrl);
}
export default {
    getImageSrc,
    getProductImage,
    getBrandLogo,
    getBannerImage,
};
//# sourceMappingURL=ImageHelper.js.map