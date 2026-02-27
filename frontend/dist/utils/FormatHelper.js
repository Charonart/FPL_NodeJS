/**
 * Format Helper - Utility functions cho formatting
 */
/**
 * Format price to Vietnamese currency
 */
export function formatPrice(price) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
        maximumFractionDigits: 0,
    }).format(price);
}
/**
 * Format price without currency symbol
 */
export function formatNumber(num) {
    return new Intl.NumberFormat('vi-VN').format(num);
}
/**
 * Calculate discount percentage
 */
export function calcDiscount(originalPrice, salePrice) {
    if (!originalPrice || originalPrice <= salePrice)
        return 0;
    return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
}
/**
 * Format date to Vietnamese locale
 */
export function formatDate(dateString) {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
    }).format(date);
}
/**
 * Format relative time (e.g., "2 ngày trước")
 */
export function formatRelativeTime(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffSeconds = Math.floor(diffMs / 1000);
    const diffMinutes = Math.floor(diffSeconds / 60);
    const diffHours = Math.floor(diffMinutes / 60);
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays > 30) {
        return formatDate(dateString);
    }
    if (diffDays > 0) {
        return `${diffDays} ngày trước`;
    }
    if (diffHours > 0) {
        return `${diffHours} giờ trước`;
    }
    if (diffMinutes > 0) {
        return `${diffMinutes} phút trước`;
    }
    return 'Vừa xong';
}
/**
 * Truncate text with ellipsis
 */
export function truncate(text, maxLength) {
    if (text.length <= maxLength)
        return text;
    return text.slice(0, maxLength).trim() + '...';
}
/**
 * Slugify text
 */
export function slugify(text) {
    return text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/Đ/g, 'D')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
}
export default {
    formatPrice,
    formatNumber,
    calcDiscount,
    formatDate,
    formatRelativeTime,
    truncate,
    slugify,
};
//# sourceMappingURL=FormatHelper.js.map