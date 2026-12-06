/// <reference types="vite/client" />
import axios from 'axios';
import type { ApiResponse, Product, Standard, Laboratory, TestingRequirement, Certification, Document, Category } from '../types';

const BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// ── Error normalization ────────────────────────────────────────
/**
 * Convert any thrown error (axios or otherwise) into a readable,
 * user-facing message. Prefer the server's `error` field, fall back
 * to the normalized axios message, then to a generic default.
 */
export function getApiErrorMessage(err: unknown, fallback = 'Failed to load data. Please try again.'): string {
  if (axios.isAxiosError(err)) {
    if (!err.response) {
      return (
        'Cannot reach the API server. Is the backend running on port 5001? ' +
        `(${err.code ?? 'network error'}${err.message ? `: ${err.message}` : ''})`
      );
    }
    const serverError = (err.response.data as { error?: unknown } | undefined)?.error;
    if (typeof serverError === 'string' && serverError.trim()) return serverError;
    // A 5xx with no JSON error body usually means the Vite dev proxy could
    // not reach the backend (it converts ECONNREFUSED into a plain 500).
    if (err.response.status >= 500) {
      return `Cannot reach the API server. Is the backend running on port 5001? (HTTP ${err.response.status} from the API/proxy)`;
    }
    return err.message || `Request failed with status ${err.response.status}`;
  }
  if (err instanceof Error && err.message) return err.message;
  return fallback;
}

// Normalize axios errors into readable messages so React Query's
// `error.message` and ErrorState show something actionable.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error)) {
      let message: string;
      if (!error.response) {
        message =
          'Cannot reach the API server. Is the backend running on port 5001? ' +
          `(${error.code ?? 'network error'})`;
      } else {
        const serverError = (error.response.data as { error?: unknown } | undefined)?.error;
        if (typeof serverError === 'string' && serverError.trim()) {
          message = serverError;
        } else if (error.response.status >= 500) {
          // Body-less 5xx is typically the Vite dev proxy failing to reach
          // the backend (ECONNREFUSED becomes a plain 500).
          message =
            'Cannot reach the API server. Is the backend running on port 5001? ' +
            `(HTTP ${error.response.status} from the API/proxy)`;
        } else {
          message = `Request failed with status ${error.response.status}`;
        }
      }
      error.message = message;
    }
    return Promise.reject(error);
  },
);

// ── Generic helpers ───────────────────────────────────────────
async function get<T>(url: string, params?: Record<string, string | number | undefined>): Promise<ApiResponse<T>> {
  const { data } = await api.get<ApiResponse<T>>(url, { params });
  return data;
}

// ── Products ──────────────────────────────────────────────────
export const productsApi = {
  list: (params?: { page?: number; limit?: number; category?: string }) =>
    get<Product[]>('/products', params as any),

  get: (id: string) => get<Product>(`/products/${id}`),

  search: async (q: string) => {
    const { data } = await api.get<ApiResponse<Product[]>>('/products/search', {
      params: { q },
      timeout: 30_000,
    });
    return data;
  },

  categories: () => get<Category[]>('/products/categories'),
};

// ── Standards ─────────────────────────────────────────────────
export const standardsApi = {
  list: (params?: { page?: number; limit?: number; status?: string }) =>
    get<Standard[]>('/standards', params as any),

  get: (id: string) => get<Standard>(`/standards/${id}`),

  search: (q: string) => get<Standard[]>('/standards/search', { q }),
};

// ── Laboratories ──────────────────────────────────────────────
export const laboratoriesApi = {
  list: (params?: { page?: number; limit?: number; city?: string; state?: string }) =>
    get<Laboratory[]>('/laboratories', params as any),

  get: (id: string) => get<Laboratory>(`/laboratories/${id}`),

  search: (q: string) => get<Laboratory[]>('/laboratories/search', { q }),
};

// ── Testing ───────────────────────────────────────────────────
export const testingApi = {
  list: (params?: { page?: number; limit?: number; productId?: string }) =>
    get<TestingRequirement[]>('/testing', params as any),

  get: (id: string) => get<TestingRequirement>(`/testing/${id}`),
};

// ── Certification ─────────────────────────────────────────────
export const certificationApi = {
  list: (params?: { page?: number; limit?: number; scheme?: string; applicability?: string }) =>
    get<Certification[]>('/certification', params as any),

  get: (id: string) => get<Certification>(`/certification/${id}`),
};

// ── Documents ─────────────────────────────────────────────────
export const documentsApi = {
  list: (params?: { page?: number; limit?: number; category?: string }) =>
    get<Document[]>('/documents', params as any),

  get: (id: string) => get<Document>(`/documents/${id}`),
};

// ── Health ────────────────────────────────────────────────────
export const healthApi = {
  check: () => get<{ status: string; timestamp: string }>('/health'),
};

export default api;
