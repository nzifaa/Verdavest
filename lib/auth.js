// lib/auth.js
// Helper untuk manage token admin

export const AUTH_TOKEN_KEY = 'admin_token';
export const AUTH_USER_KEY  = 'admin_user';

export function getToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(AUTH_TOKEN_KEY);
}

export function getAdmin() {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(AUTH_USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function isLoggedIn() {
  return !!getToken();
}

export function logout() {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(AUTH_USER_KEY);
  window.location.href = '/admin/login';
}

/**
 * Fetch wrapper yang otomatis sisipkan Bearer token
 * Contoh: apiFetch('/api/admin/dashboard')
 */
export async function apiFetch(path, options = {}) {
  const token = getToken();
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://verdavest-api.test';

  const res = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  // Token expired / tidak valid → redirect ke login
  if (res.status === 401) {
    logout();
    return null;
  }

  return res;
}
