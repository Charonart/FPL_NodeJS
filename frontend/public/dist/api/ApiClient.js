/**
 * API Client - Base HTTP client for all API calls
 */
const API_BASE_URL = 'http://localhost:3000/api/v1';
class ApiClient {
    constructor(baseUrl = API_BASE_URL) {
        this.baseUrl = baseUrl;
    }
    /**
     * Get auth token from localStorage
     */
    getToken() {
        return localStorage.getItem('auth_token');
    }
    /**
     * Build URL with query parameters
     */
    buildUrl(endpoint, params) {
        const url = new URL(`${this.baseUrl}${endpoint}`);
        if (params) {
            Object.entries(params).forEach(([key, value]) => {
                if (value !== undefined && value !== null && value !== '') {
                    url.searchParams.append(key, String(value));
                }
            });
        }
        return url.toString();
    }
    /**
     * Make API request
     */
    async request(endpoint, options = {}) {
        const { method = 'GET', body, headers = {}, params } = options;
        const url = this.buildUrl(endpoint, params);
        const requestHeaders = {
            'Content-Type': 'application/json',
            ...headers,
        };
        // Add auth token if available
        const token = this.getToken();
        if (token) {
            requestHeaders['Authorization'] = `Bearer ${token}`;
        }
        const config = {
            method,
            headers: requestHeaders,
        };
        if (body && method !== 'GET') {
            config.body = JSON.stringify(body);
        }
        try {
            const response = await fetch(url, config);
            const rawData = await response.json();
            if (!response.ok) {
                throw new Error(rawData.message || `HTTP Error: ${response.status}`);
            }
            // Backend returns: { status: 'success', data: T, message?, metadata? }
            // We normalize to: { success: true, data: T, message?, pagination? }
            const result = {
                success: rawData.status === 'success',
                data: rawData.data,
                message: rawData.message,
            };
            // Map metadata to pagination
            if (rawData.metadata) {
                result.pagination = {
                    page: rawData.metadata.page,
                    limit: rawData.metadata.limit,
                    total: rawData.metadata.total,
                    totalPages: Math.ceil(rawData.metadata.total / rawData.metadata.limit) || 1
                };
            }
            return result;
        }
        catch (error) {
            console.error(`API Error [${method} ${endpoint}]:`, error);
            throw error;
        }
    }
    // Convenience methods
    async get(endpoint, params) {
        return this.request(endpoint, { method: 'GET', params });
    }
    async post(endpoint, body) {
        return this.request(endpoint, { method: 'POST', body });
    }
    async put(endpoint, body) {
        return this.request(endpoint, { method: 'PUT', body });
    }
    async patch(endpoint, body) {
        return this.request(endpoint, { method: 'PATCH', body });
    }
    async delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    }
}
// Singleton instance
export const apiClient = new ApiClient();
export default ApiClient;
//# sourceMappingURL=ApiClient.js.map