/**
 * Auth Entry Point - Initialize auth controller
 */
import { authController } from './controllers/AuthController.js';
// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', async () => {
    console.log('[Auth] Initializing...');
    try {
        await authController.init();
        console.log('[Auth] Initialized successfully');
    }
    catch (error) {
        console.error('[Auth] Initialization error:', error);
    }
});
//# sourceMappingURL=auth.js.map