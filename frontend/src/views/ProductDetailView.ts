/**
 * Product Detail View — Render product detail page sections
 */

import type {
  Product,
  ProductImage,
  ProductVariant,
  ProductGift,
} from "../models/Product.js";
import { formatPrice, calcDiscount } from "../utils/FormatHelper.js";
import { getProductImage, getImageSrc } from "../utils/ImageHelper.js";
import { renderProductGrid } from "./ProductCardView.js";

/**
 * Render the full product detail layout
 */
export function renderProductDetail(product: Product): string {
  const mainImage = getProductImage(product);
  const images = product.images || [];
  const variants = product.variants || [];
  const gifts = product.gifts || [];
  const discount = product.original_price
    ? calcDiscount(product.original_price, product.price)
    : 0;

  return `
    <div class="pd-layout">
      <!-- Gallery -->
      <div class="pd-gallery">
        <div class="pd-gallery__main">
          <img src="${mainImage}" alt="${product.name}" id="pd-main-image" />
        </div>
        ${images.length > 1 ? renderThumbnails(images) : ""}
      </div>

      <!-- Info -->
      <div class="pd-info">
        ${renderBreadcrumb(product)}
        ${product.brand ? `<div class="pd-brand"><a href="/products.html?brand=${product.brand.slug}">${product.brand.name}</a></div>` : ""}
        <h1 class="pd-name">${product.name}</h1>

        <div class="pd-price-wrapper">
          <span class="pd-price ${discount > 0 ? "has-sale" : ""}">${formatPrice(product.price)}</span>
          ${
            product.original_price && discount > 0
              ? `<span class="pd-price-original">${formatPrice(product.original_price)}</span>
               <span class="pd-discount-badge">-${discount}%</span>`
              : ""
          }
        </div>

        ${product.short_description ? `<p class="pd-short-desc">${product.short_description}</p>` : ""}

        <hr class="pd-divider" />

        ${variants.length > 0 ? renderVariants(variants) : ""}
        ${gifts.length > 0 ? renderGifts(gifts) : ""}

        <!-- Quantity + Add to Cart -->
        <div class="pd-actions">
          <div class="pd-quantity">
            <button class="pd-quantity__btn" id="qty-decrease">−</button>
            <input type="number" class="pd-quantity__input" id="qty-input" value="1" min="1" />
            <button class="pd-quantity__btn" id="qty-increase">+</button>
          </div>
          <button class="btn btn-primary pd-add-to-cart" data-action="add-to-cart" data-product-id="${product.id}">
            THÊM VÀO GIỎ
          </button>
        </div>

        <hr class="pd-divider" />

        <!-- Meta -->
        <div class="pd-meta">
          ${product.sku ? `<span><strong>SKU:</strong> ${product.sku}</span>` : ""}
          ${product.category ? `<span><strong>Danh mục:</strong> <a href="/products.html?category=${product.category.slug}">${product.category.name}</a></span>` : ""}
          ${product.weight_grams ? `<span><strong>Trọng lượng:</strong> ${product.weight_grams}g</span>` : ""}
        </div>
      </div>
    </div>

    <!-- Tabs -->
    <div class="pd-tabs">
      <div class="pd-tabs__nav">
        <button class="pd-tabs__btn active" data-tab="description">MÔ TẢ</button>
        <button class="pd-tabs__btn" data-tab="specs">THÔNG SỐ</button>
      </div>
      <div class="pd-tabs__panel active" data-panel="description">
        <div class="pd-description">
          ${
            product.description
              ? product.description
                  .split("\n")
                  .map((p) => `<p>${p}</p>`)
                  .join("")
              : "<p>Chưa có mô tả chi tiết.</p>"
          }
        </div>
      </div>
      <div class="pd-tabs__panel" data-panel="specs">
        <div class="pd-description">
          <p><strong>Tên:</strong> ${product.name}</p>
          ${product.sku ? `<p><strong>SKU:</strong> ${product.sku}</p>` : ""}
          ${product.brand ? `<p><strong>Thương hiệu:</strong> ${product.brand.name}</p>` : ""}
          ${product.category ? `<p><strong>Danh mục:</strong> ${product.category.name}</p>` : ""}
          ${product.weight_grams ? `<p><strong>Trọng lượng:</strong> ${product.weight_grams}g</p>` : ""}
        </div>
      </div>
    </div>
  `;
}

/**
 * Render thumbnail strip
 */
function renderThumbnails(images: ProductImage[]): string {
  const sorted = [...images].sort((a, b) => a.sort_order - b.sort_order);
  return `
    <div class="pd-gallery__thumbs">
      ${sorted
        .map(
          (img, i) => `
        <div class="pd-gallery__thumb ${i === 0 ? "active" : ""}" data-image-url="${getImageSrc(img.image_url)}">
          <img src="${getImageSrc(img.image_url)}" alt="${img.alt_text || ""}" />
        </div>
      `,
        )
        .join("")}
    </div>
  `;
}

/**
 * Render breadcrumb
 */
function renderBreadcrumb(product: Product): string {
  return `
    <nav class="pd-breadcrumb">
      <a href="/">Trang chủ</a>
      <span class="separator">/</span>
      <a href="/products.html">Sản phẩm</a>
      ${
        product.category
          ? `<span class="separator">/</span><a href="/products.html?category=${product.category.slug}">${product.category.name}</a>`
          : ""
      }
      <span class="separator">/</span>
      <span>${product.name}</span>
    </nav>
  `;
}

/**
 * Render variant selectors
 */
function renderVariants(variants: ProductVariant[]): string {
  const colors = [...new Set(variants.map((v) => v.color).filter(Boolean))];
  const sizes = [...new Set(variants.map((v) => v.size).filter(Boolean))];

  let html = '<div class="pd-variants">';

  if (colors.length > 0) {
    html += `
      <div>
        <div class="pd-variant-label">Màu sắc</div>
        <div class="pd-variant-options">
          ${colors.map((c, i) => `<button class="pd-variant-btn ${i === 0 ? "active" : ""}" data-variant-type="color" data-value="${c}">${c}</button>`).join("")}
        </div>
      </div>
    `;
  }

  if (sizes.length > 0) {
    html += `
      <div>
        <div class="pd-variant-label">Kích thước</div>
        <div class="pd-variant-options">
          ${sizes.map((s, i) => `<button class="pd-variant-btn ${i === 0 ? "active" : ""}" data-variant-type="size" data-value="${s}">${s}</button>`).join("")}
        </div>
      </div>
    `;
  }

  html += "</div>";
  return html;
}

/**
 * Render gifts section
 */
function renderGifts(gifts: ProductGift[]): string {
  if (gifts.length === 0) return "";

  return `
    <div class="pd-gifts">
      <div class="pd-gift-label">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="20 12 20 22 4 22 4 12"/>
          <rect x="2" y="7" width="20" height="5"/>
          <line x1="12" y1="22" x2="12" y2="7"/>
          <path d="M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7z"/>
          <path d="M12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z"/>
        </svg>
        Quà tặng kèm:
      </div>
      <div class="pd-gift-list">
        ${gifts
          .map(
            (g) => `
          <div class="pd-gift-item">
            ${g.image_url ? `<img src="${getImageSrc(g.image_url)}" alt="${g.name}" class="pd-gift-img" />` : ""}
            <div class="pd-gift-info">
              <strong>${g.name}</strong>
              ${g.description ? `<span class="pd-gift-desc">${g.description}</span>` : ""}
            </div>
          </div>
        `,
          )
          .join("")}
      </div>
    </div>
  `;
}

/**
 * Render related products section
 */
export function renderRelatedProducts(products: Product[]): string {
  if (products.length === 0) return "";

  return `
    <section class="pd-related">
      <div class="section-header">
        <h2 class="section-title">SẢN PHẨM LIÊN QUAN</h2>
      </div>
      ${renderProductGrid(products, 4)}
    </section>
  `;
}
