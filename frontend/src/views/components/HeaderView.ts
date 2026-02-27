/**
 * Header View - Render header component
 */

import type { User } from "../../models/User.js";

export function renderHeader(user: User | null = null): string {
  const userSection = user
    ? `
      <div class="user-dropdown">
        <button class="btn btn-icon user-btn" aria-label="Tài khoản">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
          <span class="user-name">Hi, ${user.full_name.split(" ")[0]}</span>
        </button>
        <div class="user-dropdown__menu">
          ${user.is_admin ? '<a href="/admin/index.html" class="dropdown-item">Admin Dashboard</a>' : ""}
          <a href="/profile.html" class="dropdown-item">Hồ sơ</a>
          <button id="logout-btn" class="dropdown-item text-danger">Đăng xuất</button>
        </div>
      </div>
    `
    : `
      <a href="/auth.html" class="btn btn-icon" aria-label="Tài khoản">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
          <circle cx="12" cy="7" r="4"/>
        </svg>
      </a>
    `;

  return `
    <header class="header">
      <div class="container">
        <div class="header__inner">
          <!-- Logo -->
          <a href="/" class="header__logo">
            <span class="logo-text">BRUTÁL</span>
          </a>

          <!-- Navigation -->
          <nav class="header__nav">
            <a href="/" class="nav-link">TRANG CHỦ</a>
            <a href="/products.html" class="nav-link">SẢN PHẨM</a>
            <a href="/products.html?featured=true" class="nav-link">NỔI BẬT</a>
            ${user?.is_admin ? '<a href="/admin/index.html" class="nav-link" style="color: var(--accent-red); font-weight: 700;">ADMIN PANEL</a>' : ""}
          </nav>

          <!-- Actions -->
          <div class="header__actions">
            <!-- Search -->
            <button class="btn btn-icon" id="search-toggle" aria-label="Tìm kiếm">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
            </button>
            
            <!-- Cart -->
            <a href="/cart.html" class="btn btn-icon cart-btn" aria-label="Giỏ hàng">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              <span class="cart-count" id="cart-count">0</span>
            </a>

            <!-- User -->
            ${userSection}
          </div>
        </div>
      </div>
    </header>
  `;
}

/**
 * Render search overlay
 */
export function renderSearchOverlay(): string {
  return `
    <div class="search-overlay" id="search-overlay">
      <div class="search-overlay__inner">
        <form class="search-form" id="search-form">
          <input 
            type="search" 
            class="input search-input" 
            placeholder="TÌM KIẾM SẢN PHẨM..."
            id="search-input"
            autocomplete="off"
          />
          <button type="submit" class="btn btn-primary">TÌM</button>
          <button type="button" class="btn btn-icon search-close" id="search-close">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </form>
      </div>
    </div>
  `;
}

export default {
  renderHeader,
  renderSearchOverlay,
};
