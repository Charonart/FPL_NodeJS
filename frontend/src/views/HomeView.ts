/**
 * Home View - Render homepage sections
 */

import type { Banner } from "../models/Banner.js";
import type { Category } from "../models/Category.js";
import type { Brand } from "../models/Brand.js";
import type { Product } from "../models/Product.js";
import { getBannerImage, getBrandLogo } from "../utils/ImageHelper.js";
import { renderProductGrid } from "./ProductCardView.js";

/**
 * Render hero banner section
 */
export function renderHeroBanner(banners: Banner[]): string {
  if (banners.length === 0) {
    return `
      <section class="hero">
        <div class="container">
          <div class="hero__content">
            <h1 class="display-xl">Minimalist<br/>Living</h1>
            <p class="hero__subtitle">Đồ gia dụng tối giản cho cuộc sống hiện đại</p>
            <a href="/products.html" class="btn btn-primary btn-lg">XEM SẢN PHẨM</a>
          </div>
        </div>
      </section>
    `;
  }

  const banner = banners[0];
  return `
    <section class="hero" style="background-image: url('${getBannerImage(banner.image_url)}')">
      <div class="container">
        <div class="hero__content">
          <h1 class="display-xl">${banner.title}</h1>
          ${banner.subtitle ? `<p class="hero__subtitle">${banner.subtitle}</p>` : ""}
          ${
            banner.link_url
              ? `<a href="${banner.link_url}" class="btn btn-primary btn-lg">${banner.button_text || "XEM NGAY"}</a>`
              : ""
          }
        </div>
      </div>
    </section>
  `;
}

/**
 * Render category grid
 */
export function renderCategoryGrid(categories: Category[]): string {
  if (categories.length === 0) return "";

  const categoryItems = categories
    .map(
      (cat) => `
    <a href="/products.html?category=${cat.slug}" class="category-card">
      <div class="category-card__icon">
        <img src="/assets/icons/${cat.icon_name + ".svg"}" alt="${cat.name}" loading="lazy" />
      </div>
      <span class="category-card__name">${cat.name}</span>
    </a>
  `,
    )
    .join("");

  return `
    <section class="section categories-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">DANH MỤC</h2>
          <a href="/products.html" class="btn btn-secondary">XEM TẤT CẢ</a>
        </div>
        <div class="categories-grid">
          ${categoryItems}
        </div>
      </div>
    </section>
  `;
}

/**
 * Render featured products section
 */
export function renderFeaturedProducts(products: Product[]): string {
  if (products.length === 0) return "";

  return `
    <section class="section featured-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">SẢN PHẨM NỔI BẬT</h2>
          <a href="/products.html?featured=true" class="btn btn-secondary">XEM TẤT CẢ</a>
        </div>
        ${renderProductGrid(products, 4)}
      </div>
    </section>
  `;
}

/**
 * Render new products section
 */
export function renderNewProducts(products: Product[]): string {
  if (products.length === 0) return "";

  return `
    <section class="section new-products-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">SẢN PHẨM MỚI</h2>
          <a href="/products.html?sort=newest" class="btn btn-secondary">XEM TẤT CẢ</a>
        </div>
        ${renderProductGrid(products, 4)}
      </div>
    </section>
  `;
}

/**
 * Render brand showcase
 */
export function renderBrandShowcase(brands: Brand[]): string {
  if (brands.length === 0) return "";

  const brandItems = brands
    .map(
      (brand) => `
    <a href="/products.html?brand=${brand.slug}" class="brand-logo" title="${brand.name}">
      <img src="${getBrandLogo(brand.image)}" alt="${brand.name}" loading="lazy" />
    </a>
  `,
    )
    .join("");

  return `
    <section class="section brands-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">THƯƠNG HIỆU</h2>
        </div>
        <div class="brands-grid">
          ${brandItems}
        </div>
      </div>
    </section>
  `;
}

export default {
  renderHeroBanner,
  renderCategoryGrid,
  renderFeaturedProducts,
  renderNewProducts,
  renderBrandShowcase,
};
