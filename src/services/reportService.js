import { api } from "./api.js";

export const reportService = {
  getSummary: (params) => api.get("/reports/summary", { params }).then((r) => r.data),
  getDepartmentReport: (dept, params) => api.get(`/reports/department/${dept}`, { params }).then((r) => r.data),
  getDoctorPerformance: (doctorId, params) => api.get(`/reports/doctor/${doctorId}`, { params }).then((r) => r.data),
};
