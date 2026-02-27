/**
 * Product Card View - Render product card component
 */

import { getProductImage } from "../utils/ImageHelper.js";
import { formatPrice, calcDiscount } from "../utils/FormatHelper.js";
import type { Product } from "../models/Product.js";

/**
 * Render a product card
 */
export function renderProductCard(product: Product): string {
  const imageUrl = getProductImage(product);
  const discount = product.original_price
    ? calcDiscount(product.original_price, product.price)
    : 0;

  const badges: string[] = [];
  if (discount > 0) {
    badges.push(`<span class="badge badge-sale">-${discount}%</span>`);
  }
  if (product.is_new) {
    badges.push(`<span class="badge badge-new">NEW</span>`);
  }

  return `
    <article class="product-card" data-product-id="${product.id}">
      <a href="/product-detail.html?slug=${product.slug}" class="product-card__link">
        <div class="product-card__image-wrapper">
          ${badges.length > 0 ? `<div class="product-card__badges">${badges.join("")}</div>` : ""}
          <img 
            src="${imageUrl}" 
            alt="${product.name}" 
            class="product-card__image"
            loading="lazy"
          />
        </div>
        <div class="product-card__body">
          ${product.brand ? `<div class="product-card__brand">${product.brand.name}</div>` : ""}
          <h3 class="product-card__name">${product.name}</h3>
          <div class="product-card__price-wrapper">
            <span class="product-card__price ${discount > 0 ? "price-sale" : ""}">${formatPrice(product.price)}</span>
            ${
              product.original_price && discount > 0
                ? `<span class="product-card__price-original price-original">${formatPrice(product.original_price)}</span>`
                : ""
            }
          </div>
        </div>
      </a>
      <div class="product-card__actions">
        <button class="btn btn-primary btn-small" data-action="add-to-cart" data-product-id="${product.id}">
          THÊM VÀO GIỎ
        </button>
      </div>
    </article>
  `;
}

/**
 * Render a grid of product cards
 */
export function renderProductGrid(
  products: Product[],
  columns: number = 4,
): string {
  if (products.length === 0) {
    return `
      <div class="empty-state">
        <p>Không tìm thấy sản phẩm nào.</p>
      </div>
    `;
  }

  return `
    <div class="grid grid-${columns} product-grid">
      ${products.map((product) => renderProductCard(product)).join("")}
    </div>
  `;
}

export default {
  renderProductCard,
  renderProductGrid,
};
