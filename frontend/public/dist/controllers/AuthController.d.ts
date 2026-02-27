/**
 * Auth Controller - Logic cho Login/Register pages
 */
declare class AuthController {
    private loginForm;
    private registerForm;
    private errorEl;
    private successEl;
    /**
     * Initialize auth page
     */
    init(): Promise<void>;
    /**
     * Setup tab switching
     */
    private setupTabs;
    /**
     * Switch between login and register tabs
     */
    private switchTab;
    /**
     * Setup login form
     */
    private setupLoginForm;
    /**
     * Setup register form
     */
    private setupRegisterForm;
    /**
     * Show error message
     */
    private showError;
    /**
     * Show success message
     */
    private showSuccess;
    /**
     * Hide all messages
     */
    private hideMessages;
}
export declare const authController: AuthController;
export default AuthController;
//# sourceMappingURL=AuthController.d.ts.map