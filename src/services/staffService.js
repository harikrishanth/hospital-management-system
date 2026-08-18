import { api, createCrudService } from "./api.js";

export const staffService = {
  ...createCrudService("staff"),
  getRoster: (params) => api.get("/staff/roster", { params }).then((r) => r.data),
  getLeaveRequests: (params) => api.get("/staff/leave", { params }).then((r) => r.data),
  actOnLeaveRequest: (id, action) => api.post(`/staff/leave/${id}/${action}`).then((r) => r.data),
};
