/**
 * Profile Controller — Logic for User Profile Page
 */
declare class ProfileController {
    private user;
    private activeTab;
    /**
     * Initialize profile page
     */
    init(): Promise<void>;
    /**
     * Render the active panel
     */
    private renderPanel;
    /**
     * Setup event listeners
     */
    private setupEventListeners;
    /**
     * Setup password change form
     */
    private setupPasswordForm;
    /**
     * Show message in current panel
     */
    private showMessage;
}
export declare const profileController: ProfileController;
export {};
//# sourceMappingURL=ProfileController.d.ts.map