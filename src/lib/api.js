async function requestJson(url, options = {}) {
  const res = await fetch(url, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.error || 'Request failed');
    error.status = res.status;
    error.data = data;
    throw error;
  }
  return data;
}

export function getMe() {
  return requestJson('/api/auth/me');
}

export function loginClient({ email, name, phone }) {
  return requestJson('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ mode: 'client', email, name, phone }),
  });
}

export function loginAdmin({ email, password }) {
  return requestJson('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ mode: 'admin', email, password }),
  });
}

export function logoutUser() {
  return requestJson('/api/auth/logout', { method: 'POST' });
}

export function submitWorkRequest(payload) {
  return requestJson('/api/requests', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function getMyRequests() {
  return requestJson('/api/requests/mine');
}

export function getAdminDashboard() {
  return requestJson('/api/admin/dashboard');
}

export function updateAdminRequest(id, payload) {
  return requestJson(`/api/admin/requests/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export function deleteAdminRequest(id) {
  return requestJson(`/api/admin/requests/${id}`, {
    method: 'DELETE',
  });
}

export function deleteAdminClient(id) {
  return requestJson(`/api/admin/clients/${id}`, {
    method: 'DELETE',
  });
}
