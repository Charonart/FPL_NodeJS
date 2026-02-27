/**
 * Profile View — Render profile page sections
 */

import type { User } from "../models/User.js";

/**
 * Render the full profile page layout
 */
export function renderProfilePage(
  user: User,
  activeTab: string = "info",
): string {
  const initials = user.full_name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  return `
    <div class="profile-layout">
      <!-- Sidebar -->
      <aside class="profile-sidebar">
        <div class="profile-card">
          <div class="profile-avatar">${initials}</div>
          <div class="profile-card__name">${user.full_name}</div>
          <h1 class="profile-card__name">${user.full_name}</h1>
          <span class="profile-card__role">${user.is_admin ? "Quản trị viên" : "Thành viên"}</span>
        </div>
        <nav class="profile-nav">
          <button class="profile-nav__item ${activeTab === "info" ? "active" : ""}" data-tab="info">
            Thông tin tài khoản
          </button>
          <button class="profile-nav__item ${activeTab === "password" ? "active" : ""}" data-tab="password">
            Đổi mật khẩu
          </button>
          <a href="#" class="profile-nav__item" data-tab="orders">Lịch sử đơn hàng</a>
          ${user.is_admin ? '<a href="/admin/index.html" class="profile-nav__item">Quản trị Admin</a>' : ""}
          <button class="profile-nav__item profile-nav__item--danger" id="profile-logout-btn">
            Đăng xuất
          </button>
        </nav>
      </aside>

      <!-- Content -->
      <div class="profile-content">
        <div id="profile-panel"></div>
      </div>
    </div>
  `;
}

/**
 * Render account info panel
 */
export function renderInfoPanel(user: User): string {
  return `
    <div class="profile-section">
      <h2 class="profile-section__title">Thông tin tài khoản</h2>
      <div id="profile-message"></div>
      <div class="profile-info-grid">
        <div class="profile-info-item">
          <span class="profile-info-item__label">Họ tên</span>
          <span class="profile-info-item__value">${user.full_name}</span>
        </div>
        <div class="profile-info-item">
          <span class="profile-info-item__label">Email</span>
          <span class="profile-info-item__value">${user.email}</span>
        </div>
        <div class="profile-info-item">
          <span class="profile-info-item__label">Số điện thoại</span>
          <span class="profile-info-item__value">${user.phone_number || "Chưa cập nhật"}</span>
        </div>
        <div class="profile-info-item">
          <span class="profile-info-item__label">Ngày tham gia</span>
          <span class="profile-info-item__value">${new Date(user.created_at).toLocaleDateString("vi-VN")}</span>
        </div>
      </div>
    </div>
  `;
}

/**
 * Render password change panel
 */
export function renderPasswordPanel(): string {
  return `
    <div class="profile-section">
      <h2 class="profile-section__title">Đổi mật khẩu</h2>
      <div id="profile-message"></div>
      <form class="profile-form" id="password-form">
        <div class="form-group">
          <label for="current-password">Mật khẩu hiện tại</label>
          <input type="password" id="current-password" class="input" required minlength="6" />
        </div>
        <div class="form-group">
          <label for="new-password">Mật khẩu mới</label>
          <input type="password" id="new-password" class="input" required minlength="6" />
        </div>
        <div class="form-group">
          <label for="confirm-password">Xác nhận mật khẩu mới</label>
          <input type="password" id="confirm-password" class="input" required minlength="6" />
        </div>
        <button type="submit" class="btn btn-primary">CẬP NHẬT MẬT KHẨU</button>
      </form>
    </div>
  `;
}
