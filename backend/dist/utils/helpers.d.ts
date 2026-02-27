import { Response } from 'express';
/**
 * Format and send success response
 */
export declare function successResponse<T>(res: Response, data: T, message?: string, statusCode?: number, metadata?: {
    total: number;
    page: number;
    limit: number;
}): Response;
/**
 * Format and send error response
 */
export declare function errorResponse(res: Response, message: string, statusCode?: number): Response;
/**
 * Convert text to URL-friendly slug
 * Handles Vietnamese characters
 */
export declare function slugify(text: string): string;
//# sourceMappingURL=helpers.d.ts.map