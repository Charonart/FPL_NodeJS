/**
 * Checkout Controller — Logic for Checkout Page
 */

import { CartService } from "../api/CartService.js";
import {
  renderCheckoutPage,
  renderCheckoutSuccess,
} from "../views/CheckoutView.js";

class CheckoutController {
  /**
   * Initialize checkout page
   */
  async init(): Promise<void> {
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
  private setupPaymentToggle(): void {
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
  private setupPlaceOrder(): void {
    const btn = document.getElementById("btn-place-order");
    btn?.addEventListener("click", () => {
      this.placeOrder();
    });
  }

  /**
   * Validate form and place order
   */
  private placeOrder(): void {
    const form = document.getElementById("checkout-form") as HTMLFormElement;
    if (!form) return;

    // Use native form validation
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Collect form data
    const name = (document.getElementById("co-name") as HTMLInputElement)
      ?.value;
    const email = (document.getElementById("co-email") as HTMLInputElement)
      ?.value;
    const phone = (document.getElementById("co-phone") as HTMLInputElement)
      ?.value;
    const address = (document.getElementById("co-address") as HTMLInputElement)
      ?.value;
    const city = (document.getElementById("co-city") as HTMLInputElement)
      ?.value;
    const district = (
      document.getElementById("co-district") as HTMLInputElement
    )?.value;
    const note = (document.getElementById("co-note") as HTMLTextAreaElement)
      ?.value;
    const paymentMethod =
      (
        document.querySelector(
          'input[name="payment"]:checked',
        ) as HTMLInputElement
      )?.value || "cod";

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
