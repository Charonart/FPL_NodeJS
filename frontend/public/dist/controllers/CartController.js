/**
 * Cart Controller - Logic for Shopping Cart Page
 */
import { CartService } from "../api/CartService.js";
import { ProductService } from "../api/ProductService.js";
import { formatPrice } from "../utils/FormatHelper.js";
import { getProductImage } from "../utils/ImageHelper.js";
class CartController {
    constructor() {
        this.container = null;
    }
    async init() {
        console.log("[CartController] Initializing...");
        this.container = document.getElementById("cart-container");
        this.renderCart();
        this.setupEventListeners();
        // Listen to cart changes from other components/API updates
        window.addEventListener("cart-change", () => {
            this.renderCart();
        });
    }
    /**
     * Render cart items and summary
     */
    renderCart() {
        if (!this.container)
            return;
        const items = CartService.getItems();
        const count = CartService.getCount();
        const total = CartService.getTotal();
        if (items.length === 0) {
            this.container.innerHTML = `
        <div class="empty-state">
            <h2 class="text-xl font-bold mb-4">Giỏ hàng trống</h2>
            <p class="mb-6">Bạn chưa có sản phẩm nào trong giỏ hàng.</p>
            <a href="/products.html" class="btn btn-primary">Tiếp tục mua sắm</a>
        </div>
      `;
            return;
        }
        this.container.innerHTML = `
        <div class="cart-grid">
            <div class="cart-items">
                <table class="cart-table">
                    <thead>
                        <tr>
                            <th>Sản phẩm</th>
                            <th>Giá</th>
                            <th>Số lượng</th>
                            <th>Thành tiền</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        ${items.map((item) => this.renderItemRow(item)).join("")}
                    </tbody>
                </table>
            </div>

            <div class="cart-summary">
                <h3 class="summary-title">TỔNG ĐƠN HÀNG</h3>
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
                <button class="btn btn-primary w-100 mt-4" id="btn-checkout" onclick="window.location.href='/checkout.html'">
                    THANH TOÁN
                </button>
                <a href="/products.html" class="btn btn-sm btn-secondary w-100 mt-2 text-center block">
                    Tiếp tục mua sắm
                </a>
            </div>
        </div>
    `;
    }
    /**
     * Render single item row
     */
    renderItemRow(item) {
        return `
        <tr data-id="${item.productId}">
            <td>
                <div class="cart-item-info">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div>
                        <a href="/products.html?slug=${item.slug}" class="cart-item-name">${item.name}</a>
                    </div>
                </div>
            </td>
            <td>${formatPrice(item.price)}</td>
            <td>
                <div class="quantity-control">
                    <button class="quantity-btn" data-action="decrease" data-id="${item.productId}">-</button>
                    <input type="number" class="quantity-input" value="${item.quantity}" min="1" readonly>
                    <button class="quantity-btn" data-action="increase" data-id="${item.productId}">+</button>
                </div>
            </td>
            <td class="font-bold">${formatPrice(item.price * item.quantity)}</td>
            <td>
                <span class="btn-remove" data-action="remove" data-id="${item.productId}">Xóa</span>
            </td>
        </tr>
    `;
    }
    /**
     * Setup event listeners
     */
    setupEventListeners() {
        if (!this.container)
            return;
        this.container.addEventListener("click", (e) => {
            const target = e.target;
            const action = target.getAttribute("data-action");
            const id = target.getAttribute("data-id");
            if (!action || !id)
                return;
            if (action === "increase") {
                const item = CartService.getItems().find((i) => i.productId === id);
                if (item)
                    CartService.updateQuantity(id, item.quantity + 1);
            }
            if (action === "decrease") {
                const item = CartService.getItems().find((i) => i.productId === id);
                if (item)
                    CartService.updateQuantity(id, item.quantity - 1);
            }
            if (action === "remove") {
                if (confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
                    CartService.removeItem(id);
                }
            }
        });
    }
    /**
     * Initialize Global Cart Interaction (Add to Cart from any page)
     */
    initGlobal() {
        console.log("[CartController] Initializing Global Handlers...");
        document.addEventListener("click", (e) => {
            const target = e.target;
            const addToCartBtn = target.closest('[data-action="add-to-cart"]');
            if (addToCartBtn) {
                e.preventDefault();
                const productId = addToCartBtn.getAttribute("data-product-id");
                if (productId) {
                    this.handleAddToCart(productId, addToCartBtn);
                }
                else {
                    console.error("Product ID missing on add to cart button");
                }
            }
        });
    }
    /**
     * Handle Add to Cart (Global)
     */
    async handleAddToCart(productId, btn) {
        try {
            // UI Feedback - Loading
            const originalText = btn.textContent;
            const originalWidth = btn.offsetWidth;
            btn.textContent = "...";
            btn.style.width = `${originalWidth}px`;
            btn.disabled = true;
            const product = await ProductService.getById(productId);
            if (product) {
                CartService.addItem({
                    productId: product.id,
                    name: product.name,
                    price: product.price,
                    image: getProductImage(product),
                    quantity: 1,
                    slug: product.slug,
                });
                // UI Feedback - Success
                btn.textContent = "ĐÃ THÊM";
                setTimeout(() => {
                    btn.textContent = originalText || "THÊM VÀO GIỎ";
                    btn.disabled = false;
                    btn.style.width = "";
                }, 1000);
            }
        }
        catch (error) {
            console.error("[CartController] AddToCart Error:", error);
            alert("Có lỗi xảy ra. Vui lòng thử lại.");
            btn.disabled = false;
            btn.textContent =
                btn.getAttribute("data-original-text") || "THÊM VÀO GIỎ";
        }
    }
}
export const cartController = new CartController();
//# sourceMappingURL=CartController.js.map