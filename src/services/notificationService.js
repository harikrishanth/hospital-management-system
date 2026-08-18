import { api } from "./api.js";

export const notificationService = {
  getAll: (params) => api.get("/notifications", { params }).then((r) => r.data),
  markRead: (id) => api.patch(`/notifications/${id}`, { read: true }).then((r) => r.data),
  getPreferences: () => api.get("/notifications/preferences").then((r) => r.data),
  updatePreferences: (payload) => api.put("/notifications/preferences", payload).then((r) => r.data),
};
