/**
 * Checkout Controller — Logic for Checkout Page
 */
import { CartService } from "../api/CartService.js";
import { apiClient } from "../api/ApiClient.js";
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
    async placeOrder() {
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
        // Build order data for backend integration
        const orderData = {
            customer_name: name,
            customer_email: email,
            customer_phone: phone,
            shipping_address: { address, city, district },
            subtotal: total,
            shipping_fee: 0,
            discount_amount: 0,
            total_amount: total,
            customer_note: note,
            shipping_method: "standard",
            payment_method: paymentMethod,
            items: items.map((item) => ({
                product_id: item.productId,
                product_name: item.name,
                unit_price: item.price,
                quantity: item.quantity,
                total_price: item.price * item.quantity,
            })),
        };
        console.log("[CheckoutController] Sending order data:", orderData);
        try {
            const btn = document.getElementById("btn-place-order");
            if (btn)
                btn.disabled = true;
            // Call API
            const result = await apiClient.post("/orders", orderData);
            if (!result.success) {
                throw new Error(result.message || "Failed to place order");
            }
            // Clear cart
            CartService.clear();
            // Show success
            const container = document.getElementById("checkout-container");
            if (container) {
                container.innerHTML = renderCheckoutSuccess(result.data.order_number);
            }
            // Update page title
            document.title = "Đặt hàng thành công | BRUTÁL";
        }
        catch (error) {
            console.error("[CheckoutController] Order failed:", error);
            alert("Đã có lỗi xảy ra khi đặt hàng: " + error.message);
        }
        finally {
            const btn = document.getElementById("btn-place-order");
            if (btn)
                btn.disabled = false;
        }
    }
}
export const checkoutController = new CheckoutController();
//# sourceMappingURL=CheckoutController.js.map