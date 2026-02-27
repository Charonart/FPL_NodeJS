/**
 * Checkout View — Render checkout page sections
 */

import type { CartItem } from "../models/Cart.js";
import { formatPrice } from "../utils/FormatHelper.js";

/**
 * Render the full checkout page
 */
export function renderCheckoutPage(items: CartItem[], total: number): string {
  return `
    <div class="checkout-layout">
      <!-- Form Section -->
      <div class="checkout-form-section">
        <!-- Shipping Info -->
        <div class="checkout-block">
          <h2 class="checkout-block__title">Thông tin giao hàng</h2>
          <form class="checkout-form" id="checkout-form">
            <div class="form-group">
              <label for="co-name">Họ và tên *</label>
              <input type="text" id="co-name" class="input" required minlength="2" placeholder="Nguyễn Văn A" />
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="co-email">Email *</label>
                <input type="email" id="co-email" class="input" required placeholder="email@example.com" />
              </div>
              <div class="form-group">
                <label for="co-phone">Số điện thoại *</label>
                <input type="tel" id="co-phone" class="input" required placeholder="0901 234 567" />
              </div>
            </div>
            <div class="form-group">
              <label for="co-address">Địa chỉ *</label>
              <input type="text" id="co-address" class="input" required placeholder="Số nhà, đường, phường/xã" />
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="co-city">Thành phố / Tỉnh *</label>
                <input type="text" id="co-city" class="input" required placeholder="TP. Hồ Chí Minh" />
              </div>
              <div class="form-group">
                <label for="co-district">Quận / Huyện *</label>
                <input type="text" id="co-district" class="input" required placeholder="Quận 1" />
              </div>
            </div>
            <div class="form-group">
              <label for="co-note">Ghi chú</label>
              <textarea id="co-note" class="input textarea" rows="3" placeholder="Ghi chú thêm cho đơn hàng (tùy chọn)"></textarea>
            </div>
          </form>
        </div>

        <!-- Payment Method -->
        <div class="checkout-block">
          <h2 class="checkout-block__title">Phương thức thanh toán</h2>
          <div class="payment-options">
            <label class="payment-option active">
              <input type="radio" name="payment" value="cod" checked />
              <div class="payment-option__info">
                <span class="payment-option__name">Thanh toán khi nhận hàng (COD)</span>
                <span class="payment-option__desc">Thanh toán bằng tiền mặt khi giao hàng</span>
              </div>
            </label>
            <label class="payment-option">
              <input type="radio" name="payment" value="bank_transfer" />
              <div class="payment-option__info">
                <span class="payment-option__name">Chuyển khoản ngân hàng</span>
                <span class="payment-option__desc">Chuyển khoản tới tài khoản công ty</span>
              </div>
            </label>
          </div>
        </div>
      </div>

      <!-- Order Summary -->
      <div class="checkout-summary">
        <div class="summary-card">
          <h3 class="summary-card__title">Đơn hàng (${items.length} sản phẩm)</h3>
          <div class="summary-items">
            ${items.map((item) => renderSummaryItem(item)).join("")}
          </div>
          <div class="summary-row">
            <span>Tạm tính</span>
            <span>${formatPrice(total)}</span>
          </div>
          <div class="summary-row">
            <span>Phí vận chuyển</span>
            <span>Miễn phí</span>
          </div>
          <div class="summary-total">
            <span>Tổng cộng</span>
            <span>${formatPrice(total)}</span>
          </div>
          <div class="checkout-submit">
            <button class="btn btn-primary" id="btn-place-order">ĐẶT HÀNG</button>
            <a href="/cart.html" class="back-link">← Quay lại giỏ hàng</a>
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Render a single summary item
 */
function renderSummaryItem(item: CartItem): string {
  return `
    <div class="summary-item">
      <img src="${item.image}" alt="${item.name}" class="summary-item__image" />
      <div class="summary-item__info">
        <span class="summary-item__name">${item.name}</span>
        <span class="summary-item__qty">x${item.quantity}</span>
      </div>
      <span class="summary-item__price">${formatPrice(item.price * item.quantity)}</span>
    </div>
  `;
}

/**
 * Render order success state
 */
export function renderCheckoutSuccess(orderNumber: string): string {
  return `
    <div class="checkout-success">
      <div class="checkout-success__icon">✓</div>
      <h2 class="checkout-success__title">Đặt hàng thành công!</h2>
      <p class="checkout-success__desc">
        Mã đơn hàng của bạn: <strong>${orderNumber}</strong><br/>
        Chúng tôi sẽ liên hệ xác nhận trong thời gian sớm nhất.
      </p>
      <a href="/products.html" class="btn btn-primary">TIẾP TỤC MUA SẮM</a>
    </div>
  `;
}
