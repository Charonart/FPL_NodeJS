/**
 * Footer View - Render footer component
 */
export function renderFooter() {
    return `
    <footer class="footer">
      <div class="container">
        <div class="footer__grid">
          <!-- Brand -->
          <div class="footer__col">
            <h4 class="footer__title">BRUTÁL</h4>
            <p class="footer__text">
              Đồ gia dụng tối giản theo phong cách Brutalism.<br/>
              Raw. Functional. Minimal.
            </p>
          </div>

          <!-- Quick Links -->
          <div class="footer__col">
            <h5 class="footer__heading">LIÊN KẾT</h5>
            <ul class="footer__links">
              <li><a href="/products.html">Tất cả sản phẩm</a></li>
              <li><a href="/products.html?featured=true">Sản phẩm nổi bật</a></li>
              <li><a href="/products.html?sort=newest">Sản phẩm mới</a></li>
            </ul>
          </div>

          <!-- Categories -->
          <div class="footer__col">
            <h5 class="footer__heading">DANH MỤC</h5>
            <ul class="footer__links" id="footer-categories">
              <li><a href="/products.html">Đang tải...</a></li>
            </ul>
          </div>

          <!-- Contact -->
          <div class="footer__col">
            <h5 class="footer__heading">LIÊN HỆ</h5>
            <ul class="footer__contact">
              <li>Email: hello@brutal.vn</li>
              <li>Hotline: 1900 1234</li>
              <li>Địa chỉ: 123 Nguyễn Huệ, Q1, HCM</li>
            </ul>
          </div>
        </div>

        <hr class="divider" />

        <div class="footer__bottom">
          <p class="footer__copyright">
            © 2026 BRUTÁL. All rights reserved.
          </p>
          <div class="footer__social">
            <a href="#" class="social-link" aria-label="Facebook">FB</a>
            <a href="#" class="social-link" aria-label="Instagram">IG</a>
            <a href="#" class="social-link" aria-label="Twitter">TW</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}
export default {
    renderFooter,
};
//# sourceMappingURL=FooterView.js.map