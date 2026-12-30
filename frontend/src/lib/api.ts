import type {
  BankingService,
  CreateServiceRequestPayload,
  CspStats,
  Notice,
  RequestStatus,
  ServiceRequestItem,
} from '../types';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '');

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {}),
    },
    ...options,
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const err = await res.json();
      if (err?.message) message = err.message;
      if (err?.details && typeof err.details === 'object') {
        const first = Object.values(err.details)[0];
        if (typeof first === 'string') message = first;
      }
    } catch {
      // ignore non-JSON error body
    }
    throw new Error(message);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return res.json();
}

export const api = {
  health: () => request<{ status: string; service: string }>('/health'),
  getServices: (category?: string) =>
    request<BankingService[]>(
      category && category !== 'All'
        ? `/services?category=${encodeURIComponent(category)}`
        : '/services'
    ),
  getNotices: () => request<Notice[]>('/notices'),
  getStats: () => request<CspStats>('/stats'),
  createRequest: (payload: CreateServiceRequestPayload) =>
    request<ServiceRequestItem>('/requests', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  trackRequest: (referenceCode: string) =>
    request<ServiceRequestItem>(`/requests/track/${encodeURIComponent(referenceCode.trim())}`),

  // Admin endpoints
  adminLogin: (username: string, password: string) =>
    request<{ token: string; username: string }>('/admin/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),
  adminLogout: (token: string) =>
    request<{ message: string }>('/admin/logout', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    }),
  adminStats: (token: string) =>
    request<CspStats>('/admin/stats', {
      headers: { Authorization: `Bearer ${token}` },
    }),
  adminRequests: (token: string, status?: string) =>
    request<ServiceRequestItem[]>(
      status && status !== 'ALL'
        ? `/admin/requests?status=${encodeURIComponent(status)}`
        : '/admin/requests',
      { headers: { Authorization: `Bearer ${token}` } }
    ),
  adminUpdateStatus: (token: string, id: number, status: RequestStatus, adminRemarks: string) =>
    request<ServiceRequestItem>(`/admin/requests/${id}/status`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status, adminRemarks }),
    }),
  adminNotices: (token: string) =>
    request<Notice[]>('/admin/notices', {
      headers: { Authorization: `Bearer ${token}` },
    }),
  adminCreateNotice: (token: string, title: string, content: string, badge: string) =>
    request<Notice>('/admin/notices', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ title, content, badge }),
    }),
  adminDeleteNotice: (token: string, id: number) =>
    request<void>(`/admin/notices/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    }),
};
