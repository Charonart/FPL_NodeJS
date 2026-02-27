/**
 * Profile Controller — Logic for User Profile Page
 */
import { AuthService } from "../api/AuthService.js";
import { renderProfilePage, renderInfoPanel, renderPasswordPanel, } from "../views/ProfileView.js";
class ProfileController {
    constructor() {
        this.user = null;
        this.activeTab = "info";
    }
    /**
     * Initialize profile page
     */
    async init() {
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
        }
        catch (error) {
            console.error("[ProfileController] Error:", error);
            // Token invalid, redirect to login
            localStorage.removeItem("auth_token");
            window.location.href = "/auth.html?redirect=/profile.html";
        }
    }
    /**
     * Render the active panel
     */
    renderPanel() {
        const panel = document.getElementById("profile-panel");
        if (!panel || !this.user)
            return;
        if (this.activeTab === "info") {
            panel.innerHTML = renderInfoPanel(this.user);
        }
        else if (this.activeTab === "password") {
            panel.innerHTML = renderPasswordPanel();
            this.setupPasswordForm();
        }
    }
    /**
     * Setup event listeners
     */
    setupEventListeners() {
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
    setupPasswordForm() {
        const form = document.getElementById("password-form");
        if (!form)
            return;
        form.addEventListener("submit", async (e) => {
            e.preventDefault();
            const currentPassword = document.getElementById("current-password")?.value;
            const newPassword = document.getElementById("new-password")?.value;
            const confirmPassword = document.getElementById("confirm-password")?.value;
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
            }
            catch (error) {
                console.error("[ProfileController] Password update error:", error);
                this.showMessage("Lỗi đổi mật khẩu. Kiểm tra lại mật khẩu hiện tại.", "error");
            }
        });
    }
    /**
     * Show message in current panel
     */
    showMessage(text, type) {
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
//# sourceMappingURL=ProfileController.js.map