import axios from "axios";

// Central axios instance. Point VITE_API_BASE_URL at the real backend once
// it exists; every service module below funnels through this instance so
// auth headers / error handling stay in one place.
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const stored = localStorage.getItem("hms.auth");
  if (stored) {
    try {
      const { token } = JSON.parse(stored);
      if (token) config.headers.Authorization = `Bearer ${token}`;
    } catch {
      // ignore malformed storage
    }
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem("hms.auth");
      if (typeof window !== "undefined" && window.location.pathname !== "/login") {
        window.location.assign("/login");
      }
    }
    return Promise.reject(error);
  }
);

// Thin CRUD-factory so every services/*.js file stays a one-liner.
// Real endpoints return live data; until the backend exists, callers should
// catch errors and fall back to local mock data (see each page for examples).
export function createCrudService(resource) {
  return {
    getAll: (params) => api.get(`/${resource}`, { params }).then((r) => r.data),
    getById: (id) => api.get(`/${resource}/${id}`).then((r) => r.data),
    create: (payload) => api.post(`/${resource}`, payload).then((r) => r.data),
    update: (id, payload) => api.put(`/${resource}/${id}`, payload).then((r) => r.data),
    remove: (id) => api.delete(`/${resource}/${id}`).then((r) => r.data),
  };
}

export default api;
