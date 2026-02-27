/**
 * Profile View — Render profile page sections
 */
import type { User } from "../models/User.js";
/**
 * Render the full profile page layout
 */
export declare function renderProfilePage(user: User, activeTab?: string): string;
/**
 * Render account info panel
 */
export declare function renderInfoPanel(user: User): string;
/**
 * Render password change panel
 */
export declare function renderPasswordPanel(): string;
//# sourceMappingURL=ProfileView.d.ts.map