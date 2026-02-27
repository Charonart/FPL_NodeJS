/**
 * Image Helper - Xử lý URL ảnh (External URL vs Server Upload)
 */

const API_BASE_URL = "http://localhost:3000";

/**
 * Get image source URL
 * - External URLs (http/https) → use as-is
 * - Server uploads (/uploads/...) → prepend API base URL
 */
export function getImageSrc(imageUrl: string | null | undefined): string {
  if (!imageUrl) {
    return "/assets/placeholder/product.png";
  }

  // External URL - use as-is
  if (imageUrl.startsWith("http://") || imageUrl.startsWith("https://")) {
    return imageUrl;
  }

  // Server upload - prepend base URL
  return `${API_BASE_URL}${imageUrl}`;
}

/**
 * Get product primary image or first image
 * Handles both formats:
 *  - flat `image` string (from public API)
 *  - `images` array (from admin API)
 */
export function getProductImage(product: {
  image?: string | null;
  images?: Array<{ image_url: string; is_primary?: boolean }>;
}): string {
  // 1. Flat 'image' field (public API returns this)
  if (product.image) {
    return getImageSrc(product.image);
  }

  // 2. 'images' array (admin API returns this)
  if (product.images && product.images.length > 0) {
    const primary = product.images.find((img) => img.is_primary);
    if (primary) {
      return getImageSrc(primary.image_url);
    }
    return getImageSrc(product.images[0].image_url);
  }

  return "/assets/placeholder/product.png";
}

/**
 * Get brand logo
 */
export function getBrandLogo(logoUrl: string | null | undefined): string {
  if (!logoUrl) {
    return "/assets/placeholder/brand.png";
  }
  return getImageSrc(logoUrl);
}

/**
 * Get banner image
 */
export function getBannerImage(imageUrl: string | null | undefined): string {
  if (!imageUrl) {
    return "/assets/placeholder/banner.png";
  }
  return getImageSrc(imageUrl);
}

export default {
  getImageSrc,
  getProductImage,
  getBrandLogo,
  getBannerImage,
};
