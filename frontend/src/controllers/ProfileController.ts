/**
 * Profile Controller — Logic for User Profile Page
 */

import { AuthService } from "../api/AuthService.js";
import {
  renderProfilePage,
  renderInfoPanel,
  renderPasswordPanel,
} from "../views/ProfileView.js";
import type { User } from "../models/User.js";

class ProfileController {
  private user: User | null = null;
  private activeTab: string = "info";

  /**
   * Initialize profile page
   */
  async init(): Promise<void> {
    console.log("[ProfileController] Initializing...");

    const token = localStorage.getItem("auth_token");
    if (!token) {
      window.location.href = "/auth.html?redirect=/profile.html";
      return;
    }

    try {
      this.user = await AuthService.getMe();

      const container = document.getElementById("profile-container");
      if (container) {
        container.innerHTML = renderProfilePage(this.user, this.activeTab);
      }

      // Render initial panel
      this.renderPanel();

      // Setup event listeners
      this.setupEventListeners();

      console.log("[ProfileController] Initialized successfully");
    } catch (error) {
      console.error("[ProfileController] Error:", error);
      // Token invalid, redirect to login
      localStorage.removeItem("auth_token");
      window.location.href = "/auth.html?redirect=/profile.html";
    }
  }

  /**
   * Render the active panel
   */
  private renderPanel(): void {
    const panel = document.getElementById("profile-panel");
    if (!panel || !this.user) return;

    if (this.activeTab === "info") {
      panel.innerHTML = renderInfoPanel(this.user);
    } else if (this.activeTab === "password") {
      panel.innerHTML = renderPasswordPanel();
      this.setupPasswordForm();
    }
  }

  /**
   * Setup event listeners
   */
  private setupEventListeners(): void {
    // Tab navigation
    document.querySelectorAll(".profile-nav__item[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.getAttribute("data-tab");
        if (tab && tab !== this.activeTab) {
          this.activeTab = tab;
          // Update nav active state
          document
            .querySelectorAll(".profile-nav__item")
            .forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          this.renderPanel();
        }
      });
    });

    // Logout
    document
      .getElementById("profile-logout-btn")
      ?.addEventListener("click", () => {
        localStorage.removeItem("auth_token");
        window.location.href = "/";
      });
  }

  /**
   * Setup password change form
   */
  private setupPasswordForm(): void {
    const form = document.getElementById("password-form") as HTMLFormElement;
    if (!form) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const currentPassword = (
        document.getElementById("current-password") as HTMLInputElement
      )?.value;
      const newPassword = (
        document.getElementById("new-password") as HTMLInputElement
      )?.value;
      const confirmPassword = (
        document.getElementById("confirm-password") as HTMLInputElement
      )?.value;

      // Validate
      if (newPassword !== confirmPassword) {
        this.showMessage("Mật khẩu xác nhận không khớp.", "error");
        return;
      }

      if (newPassword.length < 6) {
        this.showMessage("Mật khẩu phải có ít nhất 6 ký tự.", "error");
        return;
      }

      try {
        await AuthService.updatePassword(currentPassword, newPassword);
        this.showMessage("Đổi mật khẩu thành công!", "success");
        form.reset();
      } catch (error) {
        console.error("[ProfileController] Password update error:", error);
        this.showMessage(
          "Lỗi đổi mật khẩu. Kiểm tra lại mật khẩu hiện tại.",
          "error",
        );
      }
    });
  }

  /**
   * Show message in current panel
   */
  private showMessage(text: string, type: "success" | "error"): void {
    const container = document.getElementById("profile-message");
    if (container) {
      container.innerHTML = `<div class="profile-message profile-message--${type}">${text}</div>`;
      setTimeout(() => {
        container.innerHTML = "";
      }, 5000);
    }
  }
}

export const profileController = new ProfileController();
