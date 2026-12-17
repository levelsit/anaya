import axios, { type InternalAxiosRequestConfig } from 'axios';

const routeVersion = process.env.NEXT_PUBLIC_API_VERSION || "v2";
const http = axios.create({
    baseURL: (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:9000') + "/api/" + routeVersion,
    withCredentials: true,
});

/** Optional per-request config (only used by our interceptor, not sent to the server). */
export interface HttpRequestConfig extends InternalAxiosRequestConfig {
    idempotencyKey?: string;
}

http.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const cfg = config as HttpRequestConfig;
    if (cfg.idempotencyKey) {
        config.headers['Idempotency-Key'] = cfg.idempotencyKey;
        delete cfg.idempotencyKey;
    }
    if (config.data instanceof FormData) {
        // Let the browser set Content-Type with boundary for multipart/form-data
        delete config.headers['Content-Type'];
    } else {
        config.headers['Content-Type'] = 'application/json';
    }
    return config;
});

http.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Token expired or invalid - cookies will be cleared by backend on logout
            // Optionally redirect to login page
            if (typeof window !== 'undefined') {
                // window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);

export default http;