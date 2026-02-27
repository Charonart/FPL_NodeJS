/**
 * API Client - Base HTTP client for all API calls
 */
interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
    pagination?: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}
interface RequestOptions {
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    body?: unknown;
    headers?: Record<string, string>;
    params?: Record<string, string | number | boolean>;
}
declare class ApiClient {
    private baseUrl;
    constructor(baseUrl?: string);
    /**
     * Get auth token from localStorage
     */
    private getToken;
    /**
     * Build URL with query parameters
     */
    private buildUrl;
    /**
     * Make API request
     */
    request<T>(endpoint: string, options?: RequestOptions): Promise<ApiResponse<T>>;
    get<T>(endpoint: string, params?: Record<string, string | number | boolean>): Promise<ApiResponse<T>>;
    post<T>(endpoint: string, body?: unknown): Promise<ApiResponse<T>>;
    put<T>(endpoint: string, body?: unknown): Promise<ApiResponse<T>>;
    patch<T>(endpoint: string, body?: unknown): Promise<ApiResponse<T>>;
    delete<T>(endpoint: string): Promise<ApiResponse<T>>;
}
export declare const apiClient: ApiClient;
export default ApiClient;
//# sourceMappingURL=ApiClient.d.ts.map