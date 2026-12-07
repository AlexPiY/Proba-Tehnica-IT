const TOKEN_KEY = 'token';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (t) => localStorage.setItem(TOKEN_KEY, t);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

export async function apiFetch(path, { method = 'GET', body, headers = {} } = {}) {
  const token = getToken();

  const res = await fetch(`/api${path}`, {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    if (res.status === 401) {
      clearToken();
      window.dispatchEvent(new Event('auth:logout'));
    }
    const err = new Error(data?.message || `Eroare ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export const register = (form) => apiFetch('/auth/register', { method: 'POST', body: form });
export const login = (email, password) =>
  apiFetch('/auth/login', { method: 'POST', body: { email, password } });

export const getMe = () => apiFetch('/users/me');

export const getVlogs = (tags = []) =>
  apiFetch(tags.length ? `/vlogs?tags=${encodeURIComponent(tags.join(','))}` : '/vlogs');
export const getVlog = (id) => apiFetch(`/vlogs/${id}`);
export const getTopVlogs = (limit = 3) => apiFetch(`/vlogs/top?limit=${limit}`);
export const getTags = (q = '') => apiFetch(`/vlogs/tags?search=${encodeURIComponent(q)}`);
export const createVlog = (vlog) => apiFetch('/vlogs', { method: 'POST', body: vlog });
export const updateVlog = (id, vlog) => apiFetch(`/vlogs/${id}`, { method: 'PUT', body: vlog });
export const deleteVlog = (id) => apiFetch(`/vlogs/${id}`, { method: 'DELETE' });
export const toggleLike = (id) => apiFetch(`/vlogs/${id}/like`, { method: 'POST' });
