/**
 * Auth Controller - Logic cho Login/Register pages
 */
import { AuthService } from "../api/AuthService.js";
class AuthController {
    constructor() {
        this.loginForm = null;
        this.registerForm = null;
        this.errorEl = null;
        this.successEl = null;
    }
    /**
     * Initialize auth page
     */
    async init() {
        console.log("[AuthController] Initializing...");
        // If there's a token, verify it first
        if (AuthService.isLoggedIn()) {
            try {
                // Try to get user info to verify token is valid
                const user = await AuthService.getMe();
                // Token is valid, redirect
                console.log("[AuthController] Valid session found, redirecting...");
                // Redirect based on role
                if (user.is_admin) {
                    window.location.href = "/admin/index.html";
                }
                else {
                    window.location.href = "/";
                }
                return;
            }
            catch {
                // Token is invalid, clear it and continue to show login form
                console.log("[AuthController] Invalid token, clearing...");
                localStorage.removeItem("auth_token");
            }
        }
        // Get elements
        this.loginForm = document.getElementById("login-form");
        this.registerForm = document.getElementById("register-form");
        this.errorEl = document.getElementById("auth-error");
        this.successEl = document.getElementById("auth-success");
        // Setup tabs
        this.setupTabs();
        // Setup forms
        this.setupLoginForm();
        this.setupRegisterForm();
        // Check URL for tab
        const urlParams = new URLSearchParams(window.location.search);
        const tab = urlParams.get("tab");
        if (tab === "register") {
            this.switchTab("register");
        }
        console.log("[AuthController] Initialized successfully");
    }
    /**
     * Setup tab switching
     */
    setupTabs() {
        const tabs = document.querySelectorAll(".auth-tab");
        tabs.forEach((tab) => {
            tab.addEventListener("click", () => {
                const tabId = tab.getAttribute("data-tab");
                if (tabId) {
                    this.switchTab(tabId);
                }
            });
        });
    }
    /**
     * Switch between login and register tabs
     */
    switchTab(tabId) {
        // Update tabs
        document.querySelectorAll(".auth-tab").forEach((tab) => {
            tab.classList.toggle("active", tab.getAttribute("data-tab") === tabId);
        });
        // Update panels
        document.querySelectorAll(".auth-panel").forEach((panel) => {
            panel.classList.toggle("active", panel.id === `${tabId}-panel`);
        });
        // Clear messages
        this.hideMessages();
    }
    /**
     * Setup login form
     */
    setupLoginForm() {
        if (!this.loginForm)
            return;
        this.loginForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const submitBtn = this.loginForm?.querySelector(".btn-submit");
            if (submitBtn)
                submitBtn.classList.add("loading");
            try {
                const formData = new FormData(this.loginForm);
                const data = {
                    email: formData.get("email"),
                    password: formData.get("password"),
                };
                await AuthService.login(data);
                // Redirect based on role
                const user = await AuthService.getMe();
                if (user.is_admin) {
                    window.location.href = "/admin/";
                }
                else {
                    window.location.href = "/";
                }
            }
            catch (error) {
                console.error("[AuthController] Login error:", error);
                this.showError("Email hoặc mật khẩu không đúng.");
            }
            finally {
                if (submitBtn)
                    submitBtn.classList.remove("loading");
            }
        });
    }
    /**
     * Setup register form
     */
    setupRegisterForm() {
        if (!this.registerForm)
            return;
        this.registerForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const submitBtn = this.registerForm?.querySelector(".btn-submit");
            if (submitBtn)
                submitBtn.classList.add("loading");
            try {
                const formData = new FormData(this.registerForm);
                const password = formData.get("password");
                const confirmPassword = formData.get("confirm_password");
                // Validate passwords
                if (password !== confirmPassword) {
                    this.showError("Mật khẩu xác nhận không khớp.");
                    return;
                }
                if (password.length < 6) {
                    this.showError("Mật khẩu phải có ít nhất 6 ký tự.");
                    return;
                }
                const data = {
                    email: formData.get("email"),
                    password: password,
                    full_name: formData.get("full_name"),
                    phone_number: formData.get("phone_number") || undefined,
                };
                await AuthService.register(data);
                this.showSuccess("Đăng ký thành công! Đang chuyển hướng...");
                setTimeout(() => {
                    window.location.href = "/";
                }, 1500);
            }
            catch (error) {
                console.error("[AuthController] Register error:", error);
                const errMsg = error instanceof Error
                    ? error.message
                    : "Có lỗi xảy ra. Vui lòng thử lại.";
                this.showError(errMsg);
            }
            finally {
                if (submitBtn)
                    submitBtn.classList.remove("loading");
            }
        });
    }
    /**
     * Show error message
     */
    showError(message) {
        if (this.errorEl) {
            this.errorEl.textContent = message;
            this.errorEl.classList.add("show");
        }
        if (this.successEl) {
            this.successEl.classList.remove("show");
        }
    }
    /**
     * Show success message
     */
    showSuccess(message) {
        if (this.successEl) {
            this.successEl.textContent = message;
            this.successEl.classList.add("show");
        }
        if (this.errorEl) {
            this.errorEl.classList.remove("show");
        }
    }
    /**
     * Hide all messages
     */
    hideMessages() {
        if (this.errorEl)
            this.errorEl.classList.remove("show");
        if (this.successEl)
            this.successEl.classList.remove("show");
    }
}
export const authController = new AuthController();
export default AuthController;
//# sourceMappingURL=AuthController.js.map