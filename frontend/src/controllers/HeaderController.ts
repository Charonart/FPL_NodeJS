/**
 * Header Controller - Logic cho Header Component
 */

import { AuthService } from "../api/AuthService.js";
import { CartService } from "../api/CartService.js";
import type { User } from "../models/User.js";
import { renderHeader } from "../views/components/HeaderView.js";

class HeaderController {
  private container: HTMLElement | null = null;
  private user: User | null = null;

  /**
   * Initialize header
   */
  async init(): Promise<void> {
    this.container = document.getElementById("header-container");
    if (!this.container) return;

    // Check auth state
    if (AuthService.isLoggedIn()) {
      try {
        this.user = await AuthService.getMe();
      } catch (error) {
        console.error("[HeaderController] Error fetching user:", error);
        localStorage.removeItem("auth_token");
      }
    }

    // Render logic
    this.render();

    // Initial badge update
    this.updateCartBadge();

    // Listen for Cart events
    window.addEventListener("cart-change", () => this.updateCartBadge());

    // Events
    this.setupEventListeners();
  }

  /**
   * Render header
   */
  render(): void {
    if (this.container) {
      this.container.innerHTML = renderHeader(this.user);
    }
  }

  /**
   * Update cart badge count
   */
  private updateCartBadge(): void {
    try {
      const count = CartService.getCount();
      const badge = document.getElementById("cart-count");

      if (badge) {
        badge.textContent = count.toString();
        // Optional: Toggle visibility if count > 0, depending on design
        if (count > 0) {
          badge.style.display = "grid"; // Assuming .cart-count has updated CSS or existing one
        } else {
          badge.textContent = "0";
        }
      }
    } catch (error) {
      console.error("Error updating cart badge", error);
    }
  }

  /**
   * Setup event listeners
   */
  setupEventListeners(): void {
    const logoutBtn = document.getElementById("logout-btn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        AuthService.logout();
      });
    }
  }
}

export const headerController = new HeaderController();
export default HeaderController;
