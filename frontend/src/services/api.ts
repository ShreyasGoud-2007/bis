/// <reference types="vite/client" />
import axios from 'axios';
import type { ApiResponse, Product, Standard, Laboratory, TestingRequirement, Certification, Document, Category } from '../types';

const BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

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

  search: (q: string) => get<Product[]>('/products/search', { q }),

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
