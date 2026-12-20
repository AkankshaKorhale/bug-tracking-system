const BASE_URL = import.meta.env.VITE_API_URL || '/api';

export class ApiError extends Error {
  constructor(message, status = 0, errors = null) {
    super(message);
    this.status = status;
    this.errors = errors; // field-level validation messages from the server
  }
}

const buildQuery = (params = {}) => {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') query.set(key, value);
  });
  const text = query.toString();
  return text ? `?${text}` : '';
};

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    throw new ApiError('Cannot reach the server. Make sure the backend is running on port 5000.');
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    /* response had no JSON body */
  }

  if (!response.ok) {
    throw new ApiError(payload?.message || `Request failed (${response.status})`, response.status, payload?.errors);
  }
  return payload;
}

export const api = {
  getBugs: (params) => request(`/bugs${buildQuery(params)}`),
  getStats: () => request('/bugs/stats'),
  getBug: (id) => request(`/bugs/${id}`),
  createBug: (data) => request('/bugs', { method: 'POST', body: JSON.stringify(data) }),
  updateBug: (id, data) => request(`/bugs/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteBug: (id) => request(`/bugs/${id}`, { method: 'DELETE' }),
};
