/**
 * Checkout Controller — Logic for Checkout Page
 */
import { CartService } from "../api/CartService.js";
import { renderCheckoutPage, renderCheckoutSuccess, } from "../views/CheckoutView.js";
class CheckoutController {
    /**
     * Initialize checkout page
     */
    async init() {
        console.log("[CheckoutController] Initializing...");
        const items = CartService.getItems();
        const total = CartService.getTotal();
        // Redirect if cart is empty
        if (items.length === 0) {
            window.location.href = "/cart.html";
            return;
        }
        const container = document.getElementById("checkout-container");
        if (container) {
            container.innerHTML = renderCheckoutPage(items, total);
        }
        this.setupPaymentToggle();
        this.setupPlaceOrder();
        console.log("[CheckoutController] Initialized successfully");
    }
    /**
     * Setup payment method toggle
     */
    setupPaymentToggle() {
        const options = document.querySelectorAll(".payment-option");
        options.forEach((option) => {
            option.addEventListener("click", () => {
                options.forEach((o) => o.classList.remove("active"));
                option.classList.add("active");
            });
        });
    }
    /**
     * Setup place order button
     */
    setupPlaceOrder() {
        const btn = document.getElementById("btn-place-order");
        btn?.addEventListener("click", () => {
            this.placeOrder();
        });
    }
    /**
     * Validate form and place order
     */
    placeOrder() {
        const form = document.getElementById("checkout-form");
        if (!form)
            return;
        // Use native form validation
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        // Collect form data
        const name = document.getElementById("co-name")
            ?.value;
        const email = document.getElementById("co-email")
            ?.value;
        const phone = document.getElementById("co-phone")
            ?.value;
        const address = document.getElementById("co-address")
            ?.value;
        const city = document.getElementById("co-city")
            ?.value;
        const district = document.getElementById("co-district")?.value;
        const note = document.getElementById("co-note")
            ?.value;
        const paymentMethod = document.querySelector('input[name="payment"]:checked')?.value || "cod";
        const items = CartService.getItems();
        const total = CartService.getTotal();
        // Build order data (for future backend integration)
        const orderData = {
            customer: { name, email, phone },
            shipping: { address, city, district },
            note,
            payment_method: paymentMethod,
            items: items.map((item) => ({
                product_id: item.productId,
                quantity: item.quantity,
                price: item.price,
            })),
            total_amount: total,
        };
        console.log("[CheckoutController] Order data:", orderData);
        // Generate a mock order number
        const orderNumber = `BRT-${Date.now().toString(36).toUpperCase()}`;
        // Clear cart
        CartService.clear();
        // Show success
        const container = document.getElementById("checkout-container");
        if (container) {
            container.innerHTML = renderCheckoutSuccess(orderNumber);
        }
        // Update page title
        document.title = "Đặt hàng thành công | BRUTÁL";
    }
}
export const checkoutController = new CheckoutController();
//# sourceMappingURL=CheckoutController.js.map